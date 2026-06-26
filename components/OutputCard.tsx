"use client";

import { useState } from "react";
import { Copy, Check, RefreshCw, MessageSquare, Briefcase, Mail } from "lucide-react";

export type Platform = "twitter" | "linkedin" | "newsletter";

interface OutputCardProps {
  platform: Platform;
  content: string | string[] | null;
  isLoading: boolean;
  onRegenerate: () => void;
  isRegenerating: boolean;
  animationDelay?: string;
}

const PLATFORM_CONFIG = {
  twitter: {
    label: "Twitter / X Thread",
    icon: MessageSquare,
    badgeClass: "badge-twitter",
    description: "5–7 tweets · Ready to post",
    accentColor: "#1da1f2",
  },
  linkedin: {
    label: "LinkedIn Post",
    icon: Briefcase,
    badgeClass: "badge-linkedin",
    description: "Professional · 150–300 words",
    accentColor: "#0a66c2",
  },
  newsletter: {
    label: "Newsletter Blurb",
    icon: Mail,
    badgeClass: "badge-email",
    description: "80–120 words · Email-ready",
    accentColor: "#10b981",
  },
};

function SkeletonLines({ lines = 5 }: { lines?: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{
            height: "14px",
            width: i === lines - 1 ? "60%" : "100%",
            opacity: 1 - i * 0.08,
          }}
        />
      ))}
    </div>
  );
}

export default function OutputCard({
  platform,
  content,
  isLoading,
  onRegenerate,
  isRegenerating,
  animationDelay = "0s",
}: OutputCardProps) {
  const [copied, setCopied] = useState(false);
  const config = PLATFORM_CONFIG[platform];
  const Icon = config.icon;

  const copyText =
    content === null
      ? ""
      : Array.isArray(content)
      ? content.map((t, i) => `${i + 1}/ ${t}`).join("\n\n")
      : content;

  const handleCopy = async () => {
    if (!copyText) return;
    await navigator.clipboard.writeText(copyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isEmpty = !isLoading && content === null;

  return (
    <div
      className={`glass-card animate-fade-in-up`}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0",
        overflow: "hidden",
        animationDelay,
        opacity: isEmpty ? 0.5 : 1,
      }}
    >
      {/* Card Header */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: `linear-gradient(135deg, rgba(${
            platform === "twitter" ? "29, 161, 242" : platform === "linkedin" ? "10, 102, 194" : "16, 185, 129"
          }, 0.05) 0%, transparent 100%)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: `rgba(${
                platform === "twitter" ? "29, 161, 242" : platform === "linkedin" ? "10, 102, 194" : "16, 185, 129"
              }, 0.12)`,
              border: `1px solid rgba(${
                platform === "twitter" ? "29, 161, 242" : platform === "linkedin" ? "10, 102, 194" : "16, 185, 129"
              }, 0.2)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={15} color={config.accentColor} />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: "14px", color: "var(--text-primary)" }}>
              {config.label}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "1px" }}>
              {config.description}
            </div>
          </div>
        </div>

        {/* Actions */}
        {content !== null && !isLoading && (
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              className="btn-icon"
              onClick={onRegenerate}
              disabled={isRegenerating}
              title="Regenerate"
              aria-label="Regenerate output"
            >
              <RefreshCw size={13} style={{ animation: isRegenerating ? "spin 0.7s linear infinite" : "none" }} />
            </button>
            <button
              className={`btn-icon ${copied ? "copied" : ""}`}
              onClick={handleCopy}
              title="Copy to clipboard"
              aria-label="Copy to clipboard"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: "20px",
          flex: 1,
          minHeight: "200px",
          maxHeight: "420px",
          overflowY: "auto",
        }}
      >
        {isLoading || isRegenerating ? (
          <SkeletonLines lines={platform === "twitter" ? 8 : 6} />
        ) : content === null ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "160px",
              gap: "10px",
              color: "var(--text-muted)",
            }}
          >
            <Icon size={28} opacity={0.3} />
            <span style={{ fontSize: "13px" }}>Output will appear here</span>
          </div>
        ) : platform === "twitter" && Array.isArray(content) ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {content.map((tweet, i) => (
              <div key={i}>
                <div
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.65",
                    color: "var(--text-primary)",
                    padding: "4px 0",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--text-muted)",
                      fontWeight: 600,
                      marginRight: "8px",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {i + 1}/
                  </span>
                  {tweet}
                  {/* Character count */}
                  <span
                    style={{
                      fontSize: "10px",
                      color: tweet.length > 260 ? "#ef4444" : "var(--text-muted)",
                      marginLeft: "8px",
                    }}
                  >
                    {tweet.length}/280
                  </span>
                </div>
                {i < content.length - 1 && (
                  <div className="tweet-divider">
                    <span>↓</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.75",
              color: "var(--text-primary)",
              whiteSpace: "pre-wrap",
            }}
          >
            {content as string}
          </p>
        )}
      </div>

      {/* Footer */}
      {content !== null && !isLoading && !isRegenerating && (
        <div
          style={{
            padding: "12px 20px",
            borderTop: "1px solid var(--border-subtle)",
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <button
            className="btn-ghost"
            onClick={handleCopy}
            style={{ fontSize: "12px" }}
          >
            {copied ? (
              <>
                <Check size={12} style={{ color: "var(--accent-green)" }} />
                <span style={{ color: "var(--accent-green)" }}>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={12} />
                Copy {platform === "twitter" ? "thread" : platform === "linkedin" ? "post" : "blurb"}
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
