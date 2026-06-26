"use client";
 
import { Zap, ExternalLink } from "lucide-react";
 
export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--border-subtle)",
        background: "rgba(0, 0, 0, 0.7)",
        backdropFilter: "blur(30px) saturate(210%)",
        WebkitBackdropFilter: "blur(30px) saturate(210%)",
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
          height: "56px", /* Apple navigation bar height style */
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "6px",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(255, 255, 255, 0.2)",
            }}
          >
            <Zap size={14} color="#000000" strokeWidth={2.5} />
          </div>
          <div>
            <span
              style={{
                fontWeight: 600,
                fontSize: "15px",
                color: "var(--text-primary)",
                letterSpacing: "-0.2px",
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
              padding: "4px 10px",
              borderRadius: "99px",
              background: "rgba(48, 209, 88, 0.1)",
              border: "1px solid rgba(48, 209, 88, 0.15)",
            }}
          >
            <div className="pulse-dot" />
            <span
              style={{ fontSize: "11px", color: "var(--accent-green)", fontWeight: 500 }}
            >
              MVP — Week 1
            </span>
          </div>
 
          <a
            href="https://github.com/adityashriram1843-ops/AI-content-repurpose-tool"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-icon"
            aria-label="GitHub"
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
