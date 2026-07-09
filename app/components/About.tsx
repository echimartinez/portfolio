export default function About() {
  return (
    <section style={{ maxWidth: 760, margin: "0 auto", padding: "2.5rem 2rem 0" }}>
      <SectionLabel>about</SectionLabel>
      <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "#8b949e", maxWidth: 600 }}>
        I work daily building{" "}
        <strong style={{ color: "#e6edf3", fontWeight: 500 }}>
          ETL pipelines and automated workflows
        </strong>{" "}
        with n8n, BigQuery and SQL that replace manual processes — reducing tasks that
        previously took hours to seconds. Based in Tandil, Argentina, working at{" "}
        <strong style={{ color: "#e6edf3", fontWeight: 500 }}>Accenture</strong> for{" "}
        <strong style={{ color: "#e6edf3", fontWeight: 500 }}>MercadoLibre</strong> on
        FinOps & Reporting. I integrate{" "}
        <strong style={{ color: "#e6edf3", fontWeight: 500 }}>Claude API</strong> into
        automation pipelines and use Claude Code daily for development.
      </p>
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11,
        color: "#7d8590",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        marginBottom: "1.25rem",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      {children}
      <span style={{ flex: 1, height: "0.5px", background: "#21262d" }} />
    </div>
  );
}
