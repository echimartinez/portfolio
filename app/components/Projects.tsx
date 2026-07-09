"use client";

import { SectionLabel } from "./About";

const projects = [
  {
    icon: "📊",
    name: "Chicago Taxi — KPI & SLA Analytics",
    desc: "6 production-ready BigQuery queries for revenue tracking, SLA compliance monitoring, demand heatmaps and executive KPI dashboards.",
    tags: ["BigQuery", "SQL", "KPI", "SLA"],
    url: "https://github.com/echimartinez/data-automation-workflows/tree/main/sql",
  },
  {
    icon: "🔄",
    name: "Sheets Monitor & Email Notifier",
    desc: "n8n workflow that monitors a Google Sheet hourly, detects pending items and sends automatic email notifications to the team.",
    tags: ["n8n", "Google Sheets", "Gmail", "ETL"],
    url: "https://github.com/echimartinez/data-automation-workflows/tree/main/n8n",
  },
  {
    icon: "🤖",
    name: "AI Data Classifier — Claude API",
    desc: "n8n pipeline that receives free text via webhook, classifies it with Claude API (category, priority, sentiment) and saves results to Google Sheets.",
    tags: ["Claude API", "n8n", "AI", "Webhook"],
    url: "https://github.com/echimartinez/data-automation-workflows/tree/main/ai-pipelines",
  },
  {
    icon: "🛍️",
    name: "SomosBlack — E-commerce",
    desc: "Full-stack e-commerce built from scratch with Next.js, MongoDB, MercadoPago and NextAuth for an Argentine clothing brand.",
    tags: ["Next.js", "MongoDB", "MercadoPago", "Tailwind"],
    url: "https://github.com/echimartinez/black-tandil",
  },
];

export default function Projects() {
  return (
    <section style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem 2rem 0" }}>
      <SectionLabel>projects</SectionLabel>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 12,
        }}
      >
        {projects.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#161b22",
              border: "0.5px solid #30363d",
              borderRadius: 12,
              padding: "1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              textDecoration: "none",
              transition: "all 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "#378ADD";
              el.style.background = "#0d1f35";
              el.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "#30363d";
              el.style.background = "#161b22";
              el.style.transform = "translateY(0)";
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span style={{ fontSize: 20 }}>{p.icon}</span>
              <span style={{ color: "#7d8590", fontSize: 14 }}>↗</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#f0f6fc" }}>{p.name}</div>
            <div style={{ fontSize: 13, color: "#7d8590", lineHeight: 1.6, flex: 1 }}>{p.desc}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    padding: "2px 8px",
                    borderRadius: 4,
                    background: "#21262d",
                    color: "#7d8590",
                    border: "0.5px solid #30363d",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
