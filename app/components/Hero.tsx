"use client";

import { useEffect, useState } from "react";

const pipelineSteps = [
  { label: "SAP", color: "#378ADD", bg: "#0d2137", border: "#1f4068" },
  { label: "SQL / BigQuery", color: "#e6edf3", bg: "#21262d", border: "#30363d" },
  { label: "n8n", color: "#d29922", bg: "#3a2e0a", border: "#3a2e0a" },
  { label: "Claude API", color: "#378ADD", bg: "#0d2137", border: "#1f4068" },
  { label: "Looker", color: "#3fb950", bg: "#1a3a22", border: "#1a3a22" },
];

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section style={{ padding: "5rem 2rem 4rem", maxWidth: 760, margin: "0 auto" }}>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          color: "#378ADD",
          letterSpacing: "0.08em",
          marginBottom: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: 8,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            background: "#378ADD",
            borderRadius: "50%",
            display: "inline-block",
            animation: "pulse 2s infinite",
          }}
        />
        Available for new opportunities
      </div>

      <h1
        style={{
          fontSize: "clamp(2.2rem, 6vw, 3.5rem)",
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          marginBottom: "0.5rem",
          color: "#f0f6fc",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(16px)",
          transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
        }}
      >
        Ezequiel Martinez
      </h1>

      <p
        style={{
          fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
          fontWeight: 500,
          color: "#7d8590",
          marginBottom: "2rem",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 0.2s",
        }}
      >
        Data Analyst <span style={{ color: "#378ADD" }}>&</span> Automation Developer · Accenture
      </p>

      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          background: "#161b22",
          border: "0.5px solid #30363d",
          borderRadius: 10,
          padding: "1rem 1.25rem",
          marginBottom: "2rem",
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 4,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.6s ease 0.3s",
        }}
      >
        <span style={{ color: "#7d8590", marginRight: 8 }}>$</span>
        {pipelineSteps.map((step, i) => (
          <span key={step.label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span
              style={{
                color: step.color,
                background: step.bg,
                border: `0.5px solid ${step.border}`,
                borderRadius: 4,
                padding: "2px 8px",
                fontSize: 12,
              }}
            >
              {step.label}
            </span>
            {i < pipelineSteps.length - 1 && (
              <span style={{ color: "#30363d" }}>→</span>
            )}
          </span>
        ))}
        <span style={{ color: "#3fb950", fontWeight: 700, marginLeft: 4 }}>✓</span>
        <span
          style={{
            display: "inline-block",
            width: 2,
            height: 14,
            background: "#378ADD",
            marginLeft: 4,
            verticalAlign: "middle",
            animation: "blink 1s infinite",
          }}
        />
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <a
          href="https://github.com/echimartinez"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "10px 20px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 500,
            background: "#378ADD",
            color: "#fff",
            border: "0.5px solid #378ADD",
            textDecoration: "none",
            transition: "background 0.15s",
          }}
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/ezequiel-martinez-421bb91b0"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "10px 20px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 500,
            background: "transparent",
            color: "#e6edf3",
            border: "0.5px solid #30363d",
            textDecoration: "none",
          }}
        >
          LinkedIn
        </a>
        <a
          href="mailto:echimartinez@gmail.com"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "10px 20px",
            borderRadius: 8,
            fontSize: 14,
            fontWeight: 500,
            background: "transparent",
            color: "#e6edf3",
            border: "0.5px solid #30363d",
            textDecoration: "none",
          }}
        >
          Contact
        </a>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
