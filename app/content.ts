export const links = {
  email: "mailto:echimartinez@gmail.com",
  emailLabel: "echimartinez@gmail.com",
  linkedin: "https://www.linkedin.com/in/ezequiel-martinez-ai",
  github: "https://github.com/echimartinez",
};

export const services = [
  {
    title: "End-to-end automations",
    desc: "From discovery to production: I map the process, design the flow, build it with n8n, SQL and BigQuery, integrate it with the team's tools and keep it running.",
  },
  {
    title: "AI agents & chatbots",
    desc: "Agents and chatbots built with Claude that read, classify, answer and take action. At work for managers, and on my own for email, expenses and day-to-day paperwork.",
  },
  {
    title: "RPA & data pipelines",
    desc: "Playwright bots that turn bulk loads that took hours of manual work into seconds, and ETL pipelines in BigQuery that feed the rest of the flow.",
  },
  {
    title: "Full-stack apps",
    desc: "When the automation needs a product around it, I build it: Next.js, React, MongoDB and Vercel, with payments through Mercado Pago.",
  },
];

export const experience = [
  {
    role: "Automation Developer",
    company: "Accenture",
    period: "Dec 2025 — Present",
    bullets: [
      "Design and ship end-to-end automations for several teams: discovery, design, development, integration and production rollout.",
      "Build n8n workflows and BigQuery / SQL ETL pipelines that replace manual processes. Many of them run in production today.",
      "Develop RPA bots with Playwright that turn bulk data loads from hours of manual work into seconds.",
      "Build AI-powered chatbots for managers.",
      "Transport rate load control: end-to-end pipeline in production that runs on its own every day at 6 AM in 2 minutes, replacing 5 hours of daily manual work (about 35 hours a week) shared by a team of 15 across three shifts. Built in about a month with BigQuery, orchestrated jobs, n8n-style workflows that deliver the bulk-load Excel files per carrier, a web dashboard in three languages and an LLM assistant. It added an error check that did not exist and has already caught incorrectly loaded rates.",
      "AI agent for the rates dashboard: the team asks in plain language whether a rate is loaded or how much validity it has left, and the agent picks one of three tools (control data, a live query to the operational system and Excel export). Read-only, it rejects risky requests and keeps calculations deterministic. Tested with 50+ questions; in the formal 17-question battery, including security tests, it answered all 17 correctly. In production, with an estimated saving of about 65 hours a month.",
    ],
    tags: ["n8n", "BigQuery", "SQL", "Playwright", "Claude", "ETL"],
  },
  {
    role: "Freelance Web Developer",
    company: "Independent",
    period: "Aug 2025 — Present · Remote",
    bullets: [
      "Build web apps and online stores on demand for clients, from requirements to deploy.",
      "Somos BLACK: full-stack streetwear store with online payments and user accounts (somosblack.ar).",
      "NAC: e-commerce for a clothing brand with Mercado Pago checkout, customer accounts and transactional emails (nac-nac.vercel.app).",
      "app-pilates: class booking app for a pilates studio with Google sign-in, where members free up or reschedule their own classes.",
    ],
    tags: ["Next.js", "React", "MongoDB", "Mercado Pago", "NextAuth", "Vercel"],
  },
  {
    role: "Data Analyst",
    company: "Accenture",
    period: "Dec 2024 — Dec 2025",
    bullets: [
      "Calculated KPIs and SLAs and built dashboards for the business.",
      "Automated every manual task of the role. That data background is what I use today to design automations.",
    ],
    tags: ["SQL", "BigQuery", "KPIs", "Dashboards"],
  },
];

export type Project = {
  name: string;
  kind: string;
  desc: string;
  tags: string[];
  live?: string;
  repo?: string;
};

export const caseStudy = {
  title: "Transport rate load control",
  context: "Accenture · Logistics operation · 2026",
  status: "In production · Runs daily at 6 AM in 2 min",
  problem:
    "Rates negotiated with carriers had to be loaded into an internal rates system for two business lines, long-haul and last-mile. A team of 15 across three shifts spent about 5 hours a day building the load files by hand, and nobody checked the loads for errors or could quickly see what was still pending, what had been loaded wrong or how long it had been waiting.",
  steps: [
    { name: "Discovery", desc: "Defined the business rules with the process owner, such as how to price the return leg and how to match negotiated rates against loaded ones." },
    { name: "Rate control", desc: "A job that validates the negotiated-rate tickets and writes the result to BigQuery." },
    { name: "Bulk-load files", desc: "One job per business line builds the Excel load file for each carrier, and a workflow delivers them to Drive, replacing the old ones." },
    { name: "Load check", desc: "A daily snapshot that matches negotiated vs. loaded rates and classifies every case: loaded OK, already loaded, price mismatch, validity gap, missing carrier." },
    { name: "Web dashboard", desc: "Pending items, loads per day and aging, with Excel export, in three languages, light and dark mode, and mobile." },
    { name: "AI agent with tools", desc: "Integrated in the dashboard: the team asks in plain language if a rate is loaded or how much validity it has left. The agent picks one of three read-only tools (control data, live query to the operational system, Excel export), explains the answer and keeps the conversation context. It rejects risky requests and never calculates: the numbers stay deterministic." },
  ],
  result:
    "About 35 hours a week of manual work saved (5 hours a day, every day), now done in 2 minutes. The new negotiated-vs-loaded cross-check, which didn't exist before, has already caught incorrectly loaded rates and separates \"not loaded\" from \"loaded wrong\" so the team fixes the right thing. The AI agent answers in seconds questions that used to take minutes of manual queries.",
  metrics: [
    { value: "~35 h", label: "manual work saved per week" },
    { value: "2 min", label: "daily run, fully automatic" },
    { value: "15", label: "people across 3 shifts off manual loads" },
    { value: "~1 month", label: "from discovery to production" },
    { value: "~65 h", label: "per month saved by the AI agent (estimate)" },
    { value: "50+", label: "test questions; 17/17 correct in the formal battery, incl. security" },
  ],
  tags: ["BigQuery", "SQL", "Job orchestration", "n8n-style workflows", "Python", "HTML/CSS/JS", "Drive & Sheets APIs", "LLM", "Tool calling"],
};

export const products: Project[] = [
  {
    name: "NAC",
    kind: "E-commerce · Client project",
    desc: "Online store for a clothing brand from Tandil: catalog, cart, checkout with Mercado Pago, customer accounts and transactional emails.",
    tags: ["Next.js", "MongoDB", "Mercado Pago", "NextAuth", "Resend", "Cloudinary", "Vercel"],
    live: "https://nac-nac.vercel.app",
  },
  {
    name: "Somos BLACK",
    kind: "E-commerce · Client project",
    desc: "Full-stack streetwear store built from scratch for a brand from Tandil, with online payments and user accounts.",
    tags: ["Next.js", "MongoDB", "Mercado Pago", "NextAuth", "Tailwind"],
    live: "https://www.somosblack.ar",
    repo: "https://github.com/echimartinez/black-tandil",
  },
  {
    name: "app-pilates",
    kind: "Booking app · Client project",
    desc: "Class booking app for a pilates studio: Google sign-in, and members can free up or reschedule their classes on their own.",
    tags: ["Next.js", "React", "Google Auth", "Vercel"],
  },
];

export const agents = [
  { name: "Email manager", desc: "Classifies, summarizes and answers emails, and turns them into tasks." },
  { name: "Health insurance assistant", desc: "Finds professionals, writes to them on WhatsApp and books the appointment." },
  { name: "Expense tracker", desc: "Reads bank emails and keeps my expenses up to date." },
  { name: "Career assistant", desc: "Reviews my profile and CV, searches job offers and prepares interviews." },
  { name: "Prompt generator", desc: "Builds prompts for chats, agents and the API following Anthropic's best practices." },
  { name: "AI nutritionist", desc: "Plans a weekly menu around my goals." },
];

export const demos: Project[] = [
  {
    name: "AI Data Classifier",
    kind: "n8n + Claude API",
    desc: "Receives free text through a webhook, classifies it with Claude (category, priority, sentiment) and saves the result to Google Sheets.",
    tags: ["Claude API", "n8n", "Webhook"],
    repo: "https://github.com/echimartinez/data-automation-workflows/tree/main/ai-pipelines",
  },
  {
    name: "Sheets Monitor & Email Notifier",
    kind: "n8n",
    desc: "Checks a Google Sheet every hour, detects pending items and emails the team automatically.",
    tags: ["n8n", "Google Sheets", "Gmail"],
    repo: "https://github.com/echimartinez/data-automation-workflows/tree/main/n8n",
  },
  {
    name: "Chicago Taxi — KPI & SLA Analytics",
    kind: "BigQuery",
    desc: "Six BigQuery queries for revenue tracking, SLA compliance, demand heatmaps and executive KPIs.",
    tags: ["BigQuery", "SQL"],
    repo: "https://github.com/echimartinez/data-automation-workflows/tree/main/sql",
  },
];

export const process = [
  { step: "Discover", desc: "Sit with the team, map the process and find where the hours go." },
  { step: "Design", desc: "Define the flow, the data and where AI adds value and where it doesn't." },
  { step: "Build", desc: "n8n, SQL, Playwright or code, whatever fits the problem best." },
  { step: "Integrate", desc: "Connect it to the tools the team already uses." },
  { step: "Run", desc: "Ship it to production, monitor it and keep improving it." },
];

export const stack = [
  { group: "Automation & AI", items: ["n8n", "Claude API", "Claude Code", "AI agents", "Prompt engineering", "Playwright (RPA)", "Webhooks & REST APIs", "Apps Script"] },
  { group: "Data", items: ["BigQuery", "SQL", "ETL pipelines", "PostgreSQL", "MySQL", "Python", "Power BI"] },
  { group: "Web", items: ["Next.js", "React", "JavaScript", "MongoDB", "Tailwind", "NextAuth", "Mercado Pago", "Vercel"] },
];
