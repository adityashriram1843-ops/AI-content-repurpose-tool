import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ─── Types ──────────────────────────────────────────────────────────────────

export interface RepurposeResult {
  thread: string[];
  linkedin: string;
  newsletter: string;
}

// ─── Prompt Engineering ─────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are an expert content repurposing strategist and copywriter with 10+ years of experience creating viral social media content for top podcasters, YouTubers, and thought leaders.

Your job is to transform a raw transcript or long-form content into three polished, ready-to-post formats:

1. **Twitter/X Thread**: A high-engagement thread that hooks readers immediately. Each tweet must be standalone-readable but part of a cohesive narrative.
2. **LinkedIn Post**: A professional, insight-driven post that drives meaningful engagement and positions the creator as a thought leader.
3. **Newsletter Blurb**: A concise teaser that makes readers want to consume the full original content.

You ALWAYS output valid XML with the exact structure provided. You NEVER add explanatory text outside the XML tags.`;

function buildUserPrompt(transcript: string, platform?: string): string {
  const platformInstruction = platform
    ? `Regenerate ONLY the ${platform} output. Keep the other formats' placeholders exactly as shown.`
    : "Generate all three formats.";

  return `${platformInstruction}

TRANSCRIPT / CONTENT:
"""
${transcript}
"""

OUTPUT RULES:

<twitter_thread>
- Write exactly 5-7 tweets
- Tweet 1 (hook): Must create INTENSE curiosity or make a bold, counterintuitive statement. This is the most important tweet.
- Tweets 2-6: Expand on the key insight with specific, concrete details, examples, or numbered points
- Final tweet: Strong CTA or thought-provoking question
- Each tweet MUST be under 270 characters (leave room for thread numbers)
- Write naturally — avoid corporate jargon, buzzwords, or clichés
- Use line breaks within tweets for readability (use actual newlines)
- Format: wrap each tweet in <tweet> tags, numbered naturally as part of a thread
</twitter_thread>

<linkedin_post>
- Length: 200-350 words
- First line: Must be a hook that stops the scroll — bold statement, surprising stat, or relatable story opener
- NO generic openers like "I'm excited to share..." or "Thrilled to announce..."  
- Structure: Hook → Context/Story → 3-5 Key Insights (use line breaks, not bullet symbols) → Takeaway → CTA question
- Tone: Conversational professional — like advice from a smart friend, not a press release
- End with ONE specific question that invites comments
- Use strategic white space (short paragraphs, line breaks between ideas)
</linkedin_post>

<newsletter_blurb>
- Length: 80-120 words
- Tone: Warm, conversational, like writing to a friend
- Purpose: Make them eager to listen/watch/read the full thing
- Structure: 1-2 sentence teaser → 2-3 bullet points of specific things they'll learn → closing line that creates FOMO
- Use "you" language, not "listeners" or "readers"
- Do NOT summarize everything — tease the best parts, leave them wanting more
</newsletter_blurb>

NOW OUTPUT:

<output>
<twitter_thread>
<tweet>[tweet text]</tweet>
<tweet>[tweet text]</tweet>
...
</twitter_thread>
<linkedin_post>
[linkedin post text]
</linkedin_post>
<newsletter_blurb>
[newsletter blurb text]
</newsletter_blurb>
</output>`;
}

// ─── XML Parser ──────────────────────────────────────────────────────────────

function parseOutput(rawText: string): RepurposeResult {
  // Extract tweets
  const tweetMatches = [...rawText.matchAll(/<tweet>([\s\S]*?)<\/tweet>/g)];
  const thread = tweetMatches
    .map((m) => m[1].trim())
    .filter((t) => t.length > 0);

  // Extract LinkedIn post
  const linkedinMatch = rawText.match(/<linkedin_post>([\s\S]*?)<\/linkedin_post>/);
  const linkedin = linkedinMatch ? linkedinMatch[1].trim() : "";

  // Extract newsletter blurb
  const newsletterMatch = rawText.match(/<newsletter_blurb>([\s\S]*?)<\/newsletter_blurb>/);
  const newsletter = newsletterMatch ? newsletterMatch[1].trim() : "";

  if (thread.length === 0 && !linkedin && !newsletter) {
    throw new Error("Failed to parse AI output — no content found in expected format.");
  }

  return { thread, linkedin, newsletter };
}

// ─── Route Handler ───────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { transcript, platform } = body as {
      transcript: string;
      platform?: "twitter" | "linkedin" | "newsletter";
    };

    // Validation
    if (!transcript || typeof transcript !== "string") {
      return NextResponse.json(
        { error: "transcript is required and must be a string" },
        { status: 400 }
      );
    }

    const trimmed = transcript.trim();
    if (trimmed.length < 50) {
      return NextResponse.json(
        { error: "Transcript is too short. Please provide at least 50 characters." },
        { status: 400 }
      );
    }

    if (trimmed.length > 50000) {
      return NextResponse.json(
        { error: "Transcript is too long. Please keep it under 50,000 characters." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
      return NextResponse.json(
        { error: "Google Gemini API key is missing. Please check your .env.local file." },
        { status: 401 }
      );
    }

    // Call Gemini 2.5 Flash (highly capable, fast and structured output model)
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: buildUserPrompt(trimmed, platform),
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    const rawText = response.text || "";
    const result = parseOutput(rawText);

    // If regenerating a single platform, only return that one
    if (platform) {
      return NextResponse.json({
        platform,
        content:
          platform === "twitter"
            ? result.thread
            : platform === "linkedin"
            ? result.linkedin
            : result.newsletter,
      });
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error("[repurpose] Error:", error);

    if (error instanceof Error) {
      if (error.message.includes("API_KEY_INVALID") || error.message.includes("API key not valid")) {
        return NextResponse.json(
          { error: "Invalid Google Gemini API key. Please check your .env.local file." },
          { status: 401 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}

