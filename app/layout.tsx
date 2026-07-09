import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ezequiel Martinez — Data Analyst & Automation Developer",
  description: "Portfolio of Ezequiel Martinez. Data Analyst & Automation Developer at Accenture working for MercadoLibre. Specialized in n8n, BigQuery, SQL and Claude API.",
  openGraph: {
    title: "Ezequiel Martinez — Data Analyst & Automation Developer",
    description: "ETL pipelines, automated workflows and AI integrations.",
    url: "https://ezequielmartinez.vercel.app",
    siteName: "Ezequiel Martinez Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
