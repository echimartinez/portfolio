import { SectionLabel } from "./About";

const skills = [
  { label: "n8n", accent: true },
  { label: "BigQuery", accent: true },
  { label: "SQL", accent: true },
  { label: "Claude API", accent: true },
  { label: "Claude Code", accent: true },
  { label: "Looker", accent: false },
  { label: "Power BI", accent: false },
  { label: "ETL Pipelines", accent: false },
  { label: "Prompt Engineering", accent: false },
  { label: "JavaScript", accent: false },
  { label: "Python", accent: false },
  { label: "PostgreSQL", accent: false },
  { label: "MySQL", accent: false },
  { label: "AppScript", accent: false },
  { label: "Scrum", accent: false },
];

export default function Stack() {
  return (
    <section style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem 2rem 0" }}>
      <SectionLabel>stack</SectionLabel>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {skills.map((skill) => (
          <span
            key={skill.label}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              padding: "5px 12px",
              borderRadius: 6,
              border: skill.accent ? "0.5px solid #1f4068" : "0.5px solid #30363d",
              color: skill.accent ? "#378ADD" : "#8b949e",
              background: skill.accent ? "#0d2137" : "#161b22",
            }}
          >
            {skill.label}
          </span>
        ))}
      </div>
    </section>
  );
}
