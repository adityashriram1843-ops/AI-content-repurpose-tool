"use client";

import { Zap, ExternalLink } from "lucide-react";

export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--border-subtle)",
        background: "rgba(9, 9, 15, 0.8)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        className="container-app"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "9px",
              background: "var(--gradient-brand)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 14px rgba(139, 92, 246, 0.4)",
            }}
          >
            <Zap size={18} color="white" strokeWidth={2.5} />
          </div>
          <div>
            <span
              style={{
                fontWeight: 700,
                fontSize: "17px",
                color: "var(--text-primary)",
                letterSpacing: "-0.3px",
              }}
            >
              Repurpose
              <span className="text-gradient">.ai</span>
            </span>
          </div>
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "5px 12px",
              borderRadius: "99px",
              background: "rgba(16, 185, 129, 0.08)",
              border: "1px solid rgba(16, 185, 129, 0.2)",
            }}
          >
            <div className="pulse-dot" />
            <span
              style={{ fontSize: "12px", color: "var(--accent-green)", fontWeight: 500 }}
            >
              MVP — Week 1
            </span>
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-icon"
            aria-label="GitHub"
          >
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
