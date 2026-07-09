"use client";

import { SectionLabel } from "./About";

const links = [
  { label: "echimartinez@gmail.com", href: "mailto:echimartinez@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ezequiel-martinez-421bb91b0" },
  { label: "GitHub", href: "https://github.com/echimartinez" },
];

export default function Contact() {
  return (
    <section style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem 2rem 4rem" }}>
      <SectionLabel>contact</SectionLabel>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#161b22",
              border: "0.5px solid #30363d",
              borderRadius: 10,
              padding: "12px 16px",
              fontSize: 14,
              color: "#8b949e",
              textDecoration: "none",
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "#378ADD";
              el.style.color = "#378ADD";
              el.style.background = "#0d2137";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "#30363d";
              el.style.color = "#8b949e";
              el.style.background = "#161b22";
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
