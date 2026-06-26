"use client";

import { useState, useRef } from "react";
import { FileText, Sparkles, X } from "lucide-react";

const SAMPLE_TRANSCRIPT = `In this episode, we talked about the biggest mistake most creators make when they start monetizing — they go after sponsorships before they have leverage.

Here's the thing: sponsors don't care about your follower count as much as they care about your audience's trust in you. And trust is built through consistency, specificity, and value. If you've been posting three times a week for a year and your audience actually listens to your recommendations, you have leverage. But most creators try to skip that step.

The second thing we covered is productized services. Instead of doing one-off consulting calls — which are exhausting and don't scale — you package your expertise into a repeatable outcome. Like: "I'll audit your YouTube channel and give you a 10-point action plan in 48 hours." That's a product, not a service. You can charge $200–$500, do it in two hours, and repeat it 10 times a month.

The third point is about digital products versus communities. Communities are high-maintenance — you're basically the mayor of a small town. Digital products — templates, guides, mini-courses — are lower friction and can sell while you sleep. The sweet spot is a digital product that naturally leads into a community if people want more.

And finally: don't ignore your email list. Social platforms will throttle your reach. Email is the one channel where you own the relationship. Even 500 engaged email subscribers can be worth more than 50,000 passive followers on Instagram.`;

interface TranscriptInputProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export default function TranscriptInput({
  value,
  onChange,
  onSubmit,
  isLoading,
}: TranscriptInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;
  const charCount = value.length;
  const isReady = wordCount >= 50;

  const loadSample = () => {
    onChange(SAMPLE_TRANSCRIPT);
    textareaRef.current?.focus();
  };

  const clearInput = () => {
    onChange("");
    textareaRef.current?.focus();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* Label row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontWeight: 600,
            fontSize: "14px",
            color: "var(--text-primary)",
          }}
        >
          <FileText size={15} style={{ color: "var(--accent-purple)" }} />
          Your Content
        </label>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {value && (
            <button className="btn-ghost" onClick={clearInput} style={{ fontSize: "12px", padding: "5px 10px" }}>
              <X size={12} />
              Clear
            </button>
          )}
          <button className="btn-ghost" onClick={loadSample} style={{ fontSize: "12px", padding: "5px 10px" }}>
            <Sparkles size={12} />
            Load sample
          </button>
        </div>
      </div>

      {/* Textarea */}
      <div style={{ position: "relative" }}>
        <textarea
          ref={textareaRef}
          className="transcript-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Paste your transcript, podcast notes, blog post, or any long-form content here…

Tips for best results:
• Paste at least 200 words for richer outputs
• Include the key insights, stories, and takeaways
• Works great with podcast transcripts, YouTube auto-captions, and blog drafts"
          rows={10}
          style={{
            borderColor: isFocused
              ? "rgba(139, 92, 246, 0.5)"
              : value
              ? "rgba(255,255,255,0.1)"
              : "var(--border-subtle)",
          }}
        />
      </div>

      {/* Footer row: word count + submit */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        {/* Counters */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "12px",
            color: "var(--text-muted)",
          }}
        >
          <span>
            <span
              style={{
                color: isReady ? "var(--accent-green)" : wordCount > 20 ? "var(--text-secondary)" : "var(--text-muted)",
                fontWeight: 600,
              }}
            >
              {wordCount.toLocaleString()}
            </span>{" "}
            words
          </span>
          <span>{charCount.toLocaleString()} chars</span>
          {!isReady && wordCount > 0 && (
            <span style={{ color: "rgba(139, 92, 246, 0.7)" }}>
              {50 - wordCount} more words recommended
            </span>
          )}
        </div>

        {/* CTA Button */}
        <button
          id="repurpose-btn"
          className="btn-primary"
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          style={{ minWidth: "180px" }}
        >
          {isLoading ? (
            <>
              <div className="spinner" />
              Generating…
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Repurpose Content →
            </>
          )}
        </button>
      </div>

      {/* Hint */}
      {!isReady && !value && (
        <p style={{ fontSize: "12px", color: "var(--text-muted)", textAlign: "center" }}>
          Supports podcast transcripts, YouTube captions, blog posts, and meeting notes
        </p>
      )}
    </div>
  );
}
