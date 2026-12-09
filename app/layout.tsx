import type { Metadata } from "next";
import "./globals.css";

const description =
  "AI Automation Engineer. I design and ship end-to-end automations and AI agents with n8n, Claude, BigQuery and Playwright, and build the web apps around them. Remote or Mar del Plata, Argentina.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-nine-eta-96.vercel.app"),
  title: "Ezequiel Martinez | AI Automation Engineer",
  description,
  openGraph: {
    title: "Ezequiel Martinez | AI Automation Engineer",
    description,
    url: "/",
    siteName: "Ezequiel Martinez",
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
