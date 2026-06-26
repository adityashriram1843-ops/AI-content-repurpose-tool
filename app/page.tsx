"use client";

import { useState } from "react";
import Header from "@/components/Header";
import TranscriptInput from "@/components/TranscriptInput";
import OutputCard, { Platform } from "@/components/OutputCard";
import { AlertCircle, ArrowDown, Sparkles, Zap, Clock, Users } from "lucide-react";
import type { RepurposeResult } from "@/app/api/repurpose/route";

type OutputState = RepurposeResult | null;
type RegeneratingState = Platform | null;

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [output, setOutput] = useState<OutputState>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [regenerating, setRegenerating] = useState<RegeneratingState>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleRepurpose = async () => {
    if (!transcript.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/repurpose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setOutput(data as RepurposeResult);
      setHasGenerated(true);

      // Scroll to outputs
      setTimeout(() => {
        document.getElementById("outputs-section")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async (platform: Platform) => {
    if (!transcript.trim() || regenerating) return;
    setRegenerating(platform);
    setError(null);

    try {
      const res = await fetch("/api/repurpose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript, platform }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setOutput((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          ...(platform === "twitter" ? { thread: data.content } : {}),
          ...(platform === "linkedin" ? { linkedin: data.content } : {}),
          ...(platform === "newsletter" ? { newsletter: data.content } : {}),
        };
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Regeneration failed.");
    } finally {
      setRegenerating(null);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <main style={{ flex: 1, paddingBottom: "80px" }}>
        {/* ─── Hero Section ─────────────────────────────── */}
        <section
          style={{
            padding: "72px 0 56px",
            textAlign: "center",
          }}
        >
          <div className="container-app">
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                borderRadius: "99px",
                background: "var(--gradient-brand-subtle)",
                border: "1px solid var(--border-glow)",
                marginBottom: "28px",
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--accent-purple)",
              }}
            >
              <Zap size={12} />
              Powered by Google Gemini
            </div>

            {/* Headline */}
            <h1
              style={{
                fontSize: "clamp(36px, 6vw, 64px)",
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-2px",
                marginBottom: "20px",
                color: "var(--text-primary)",
              }}
            >
              One transcript.
              <br />
              <span className="text-gradient">Three social posts.</span>
              <br />
              One click.
            </h1>

            {/* Subhead */}
            <p
              style={{
                fontSize: "clamp(16px, 2vw, 19px)",
                color: "var(--text-secondary)",
                maxWidth: "560px",
                margin: "0 auto 40px",
                lineHeight: 1.6,
              }}
            >
              Paste any podcast transcript, YouTube script, or blog post — get a
              Twitter thread, LinkedIn post, and newsletter blurb instantly.
            </p>

            {/* Social proof strip */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "32px",
                flexWrap: "wrap",
                fontSize: "13px",
                color: "var(--text-muted)",
              }}
            >
              {[
                { icon: Clock, text: "Saves 2+ hrs/episode" },
                { icon: Users, text: "Built for creators" },
                { icon: Sparkles, text: "Gemini 2.5 Flash" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <Icon size={13} style={{ color: "var(--accent-purple)" }} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Input Section ────────────────────────────── */}
        <section style={{ marginBottom: "48px" }}>
          <div className="container-app" style={{ maxWidth: "800px" }}>
            <div className="glass-card" style={{ padding: "28px 32px" }}>
              <TranscriptInput
                value={transcript}
                onChange={setTranscript}
                onSubmit={handleRepurpose}
                isLoading={isLoading}
              />

              {/* Error State */}
              {error && (
                <div
                  style={{
                    marginTop: "16px",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    background: "rgba(239, 68, 68, 0.08)",
                    border: "1px solid rgba(239, 68, 68, 0.2)",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    fontSize: "13px",
                    color: "#f87171",
                  }}
                >
                  <AlertCircle size={15} style={{ flexShrink: 0, marginTop: "1px" }} />
                  <div>
                    <strong>Error: </strong>
                    {error}
                    {error.includes("API key") && (
                      <div style={{ marginTop: "6px", color: "rgba(248, 113, 113, 0.8)" }}>
                        Create a <code style={{ fontSize: "12px" }}>.env.local</code> file with{" "}
                        <code style={{ fontSize: "12px" }}>GEMINI_API_KEY=your_key</code> and restart the server.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ─── Scroll indicator ─────────────────────────── */}
        {isLoading && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              marginBottom: "36px",
              color: "var(--text-muted)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "13px",
                padding: "10px 20px",
                borderRadius: "99px",
                background: "var(--gradient-brand-subtle)",
                border: "1px solid var(--border-glow)",
                color: "var(--accent-purple)",
              }}
            >
              <div className="spinner" style={{ borderTopColor: "var(--accent-purple)", borderColor: "rgba(139,92,246,0.2)" }} />
              Gemini is reading your content and crafting your posts…
            </div>
          </div>
        )}

        {/* ─── Arrow indicator (after first gen, not loading) ─── */}
        {!isLoading && hasGenerated && !output && (
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
            <ArrowDown size={20} style={{ color: "var(--text-muted)", animation: "fadeInUp 1s ease infinite alternate" }} />
          </div>
        )}

        {/* ─── Output Section ───────────────────────────── */}
        {(isLoading || hasGenerated) && (
          <section id="outputs-section">
            <div className="container-app">
              {/* Section header */}
              <div
                style={{
                  marginBottom: "24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <div>
                  <h2
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "var(--text-primary)",
                      letterSpacing: "-0.3px",
                    }}
                  >
                    Your Repurposed Content
                  </h2>
                  <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "3px" }}>
                    Click any card to copy · Use regenerate to get a fresh variation
                  </p>
                </div>
                {output && !isLoading && (
                  <button
                    className="btn-ghost"
                    onClick={handleRepurpose}
                    style={{ fontSize: "13px" }}
                  >
                    <Sparkles size={13} />
                    Regenerate all
                  </button>
                )}
              </div>

              {/* Output grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "20px",
                  alignItems: "start",
                }}
              >
                <OutputCard
                  platform="twitter"
                  content={output?.thread ?? null}
                  isLoading={isLoading}
                  onRegenerate={() => handleRegenerate("twitter")}
                  isRegenerating={regenerating === "twitter"}
                  animationDelay="0.05s"
                />
                <OutputCard
                  platform="linkedin"
                  content={output?.linkedin ?? null}
                  isLoading={isLoading}
                  onRegenerate={() => handleRegenerate("linkedin")}
                  isRegenerating={regenerating === "linkedin"}
                  animationDelay="0.15s"
                />
                <OutputCard
                  platform="newsletter"
                  content={output?.newsletter ?? null}
                  isLoading={isLoading}
                  onRegenerate={() => handleRegenerate("newsletter")}
                  isRegenerating={regenerating === "newsletter"}
                  animationDelay="0.25s"
                />
              </div>
            </div>
          </section>
        )}

        {/* ─── Empty state / How it works ───────────────── */}
        {!hasGenerated && !isLoading && (
          <section>
            <div className="container-app" style={{ maxWidth: "800px" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                  gap: "16px",
                  marginTop: "8px",
                }}
              >
                {[
                  {
                    step: "01",
                    title: "Paste your content",
                    desc: "Any transcript, script, notes, or blog post works.",
                  },
                  {
                    step: "02",
                    title: "One click",
                    desc: "Gemini reads your content and crafts platform-native posts.",
                  },
                  {
                    step: "03",
                    title: "Copy & post",
                    desc: "Ready-to-post outputs with zero rewriting needed.",
                  },
                ].map(({ step, title, desc }) => (
                  <div
                    key={step}
                    className="glass-card"
                    style={{ padding: "20px 22px" }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "var(--accent-purple)",
                        letterSpacing: "1px",
                        marginBottom: "8px",
                      }}
                    >
                      STEP {step}
                    </div>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        marginBottom: "6px",
                      }}
                    >
                      {title}
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                      {desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* ─── Footer ───────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid var(--border-subtle)",
          padding: "20px 0",
          textAlign: "center",
          fontSize: "12px",
          color: "var(--text-muted)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="container-app">
          <span>Repurpose.ai MVP · Week 1 Build · Powered by </span>
          <span className="text-gradient" style={{ fontWeight: 600 }}>
            Gemini 2.5 Flash
          </span>
        </div>
      </footer>
    </div>
  );
}
