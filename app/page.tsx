import { agents, caseStudy, demos, experience, links, process, products, services, stack, type Project } from "./content";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#case-study", label: "Case study" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

const pipeline = [
  { label: "Manual process", cls: "text-muted border-line bg-panel" },
  { label: "n8n", cls: "text-amber-400 border-amber-900/60 bg-amber-950/40" },
  { label: "Claude", cls: "text-accent border-accent/30 bg-accent/10" },
  { label: "BigQuery", cls: "text-fg border-line bg-panel" },
  { label: "Production", cls: "text-emerald-400 border-emerald-900/60 bg-emerald-950/40" },
];

function Section({ id, label, title, children }: { id: string; label: string; title?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-4xl scroll-mt-20 px-6 pt-20">
      <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        {label}
        <span className="h-px flex-1 bg-line" />
      </div>
      {title && <h2 className="mb-8 text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>}
      {children}
    </section>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <span key={t} className="rounded border border-line bg-[#21262d] px-2 py-0.5 font-mono text-[11px] text-muted">
          {t}
        </span>
      ))}
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="flex flex-col gap-3 rounded-xl border border-line bg-panel p-5 transition hover:-translate-y-0.5 hover:border-accent/60">
      <div>
        <div className="font-mono text-[11px] text-muted">{p.kind}</div>
        <h3 className="mt-1 text-base font-semibold text-white">{p.name}</h3>
      </div>
      <p className="flex-1 text-sm leading-relaxed text-muted">{p.desc}</p>
      <Tags tags={p.tags} />
      {(p.live || p.repo) && (
        <div className="flex gap-4 pt-1 text-sm">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Live site ↗
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Code ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}

const btn = "inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-medium transition";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/70 bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-3">
          <a href="#top" className="font-mono text-sm text-white">ezequiel<span className="text-accent">.</span>martinez</a>
          <ul className="hidden gap-6 text-sm text-muted sm:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-white">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-6 pt-20 sm:pt-28">
          <div className="fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Open to AI Automation &amp; AI Agents roles · Remote or Mar del Plata, AR
          </div>
          <h1 className="fade-in text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl">
            Ezequiel Martinez
          </h1>
          <p className="fade-in mt-3 text-xl font-semibold text-accent sm:text-2xl">AI Automation Engineer</p>
          <p className="fade-in mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            I design and ship <strong className="font-medium text-fg">end-to-end automations and AI agents</strong>{" "}
            that
            take manual work off teams&apos; plates, from the first conversation about the process to the flow running in
            production. Today I do it as an Automation Developer at <strong className="font-medium text-fg">Accenture</strong>,
            and I also build the web apps around it.
          </p>

          <div className="fade-in mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-panel px-4 py-3 font-mono text-xs">
            <span className="mr-2 text-muted">$</span>
            {pipeline.map((s, i) => (
              <span key={s.label} className="flex items-center gap-1.5">
                <span className={`rounded border px-2 py-0.5 ${s.cls}`}>{s.label}</span>
                {i < pipeline.length - 1 && <span className="text-line">→</span>}
              </span>
            ))}
            <span className="ml-1 font-bold text-emerald-400">✓</span>
          </div>

          <div className="fade-in mt-8 flex flex-wrap gap-3">
            <a href={links.email} className={`${btn} bg-accent text-white hover:bg-accent/85`}>Get in touch</a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={`${btn} border border-line text-fg hover:border-accent hover:text-accent`}>LinkedIn</a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className={`${btn} border border-line text-fg hover:border-accent hover:text-accent`}>GitHub</a>
          </div>
        </section>

        <Section id="work" label="what I do" title="I turn manual processes into systems that run on their own">
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="rounded-xl border border-line bg-panel p-5">
                <h3 className="text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-5">
            {process.map((p, i) => (
              <li key={p.step} className="rounded-xl border border-dashed border-line p-4">
                <div className="font-mono text-[11px] text-accent">0{i + 1}</div>
                <div className="mt-1 text-sm font-semibold text-white">{p.step}</div>
                <p className="mt-1 text-xs leading-relaxed text-muted">{p.desc}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" label="experience" title="Where I do it">
          <div className="space-y-4">
            {experience.map((e) => (
              <article key={e.role} className="rounded-xl border border-line bg-panel p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">
                    {e.role} <span className="font-normal text-muted">· {e.company}</span>
                  </h3>
                  <span className="font-mono text-xs text-muted">{e.period}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-accent">▹</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <Tags tags={e.tags} />
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="case-study" label="case study" title={caseStudy.title}>
          <article className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="text-muted">{caseStudy.context}</span>
              <span className="rounded-full border border-emerald-900/60 bg-emerald-950/40 px-2.5 py-0.5 text-emerald-400">{caseStudy.status}</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {caseStudy.metrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-accent/30 bg-accent/10 p-4">
                  <div className="text-2xl font-bold text-white">{m.value}</div>
                  <div className="mt-1 text-xs text-muted">{m.label}</div>
                </div>
              ))}
            </div>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-accent">Problem</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{caseStudy.problem}</p>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-accent">What I built</h3>
            <ol className="mt-3 grid gap-3 sm:grid-cols-2">
              {caseStudy.steps.map((s, i) => (
                <li key={s.name} className="rounded-lg border border-line/70 p-4">
                  <div className="text-sm font-semibold text-white">
                    <span className="mr-2 font-mono text-xs text-accent">0{i + 1}</span>
                    {s.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{s.desc}</p>
                </li>
              ))}
            </ol>
            <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-accent">Result</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{caseStudy.result}</p>
            <div className="mt-5">
              <Tags tags={caseStudy.tags} />
            </div>
          </article>
        </Section>

        <Section id="projects" label="projects" title="Products I've built">
          <div className="grid gap-3 md:grid-cols-3">
            {products.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>

          <h3 className="mt-14 text-xl font-bold text-white">AI agents I use every day</h3>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Personal agents built with Claude to automate my own routine. Private, but happy to demo them in an interview.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {agents.map((a) => (
              <div key={a.name} className="rounded-xl border border-line bg-panel p-4">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <h4 className="text-sm font-semibold text-white">{a.name}</h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">{a.desc}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-bold text-white">Open-source automation samples</h3>
          <p className="mt-2 max-w-2xl text-sm text-muted">Workflows and queries you can read and run.</p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {demos.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
        </Section>

        <Section id="stack" label="stack" title="Tools I work with">
          <div className="grid gap-6 sm:grid-cols-3">
            {stack.map((g) => (
              <div key={g.group}>
                <h3 className="mb-3 text-sm font-semibold text-white">{g.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-md border border-line bg-panel px-2.5 py-1 font-mono text-xs text-muted">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" label="contact">
          <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 to-transparent p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Have a process that eats hours every week?</h2>
            <p className="mt-3 max-w-2xl text-muted">
              I&apos;m looking for AI Automation Engineer, AI Agents Engineer or Automation Developer roles, remote or on-site in
              Mar del Plata. Let&apos;s talk.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={links.email} className={`${btn} bg-accent text-white hover:bg-accent/85`}>{links.emailLabel}</a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={`${btn} border border-line text-fg hover:border-accent hover:text-accent`}>LinkedIn</a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className={`${btn} border border-line text-fg hover:border-accent hover:text-accent`}>GitHub</a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="mx-auto max-w-4xl px-6 py-12 font-mono text-xs text-muted">
        Built with Next.js and Claude Code · Mar del Plata, Argentina
      </footer>
    </>
  );
}
