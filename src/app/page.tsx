import projectsData from "../../data/projects.json";
import { ProjectCard } from "@/components/ProjectCard";
import type { ProjectsPayload } from "@/types/portfolio";

const FDE_LOOP = [
  {
    step: "01. Discover",
    detail: "Shadow workflows and pinpoint where manual steps, latency, or failure modes cost time.",
  },
  {
    step: "02. Define",
    detail: "Lock explicit success metrics, free-tier budgets, and failure boundaries before coding.",
  },
  {
    step: "03. Design",
    detail: "Choose static-first, zero-lock-in architectures with deterministic fallbacks for every upstream API.",
  },
  {
    step: "04. Build",
    detail: "Ship modular fullstack and AI systems backed by strict auth checks and integration tests.",
  },
  {
    step: "05. Deploy",
    detail: "Automate CI/CD builds with pre-deploy smoke gates, secret leak scans, and documented rollbacks.",
  },
  {
    step: "06. Observe",
    detail: "Verify live HTTP health, surface fallback telemetry transparently, and monitor cold-start UX.",
  },
  {
    step: "07. Adopt",
    detail: "Structure single-page interfaces with progressive disclosure so reviewers evaluate work fast.",
  },
  {
    step: "08. Learn",
    detail: "Document known limitations candidly, prune redundant prototypes, and tighten system reliability.",
  },
];

const EXPERIENCE = [
  {
    period: "2025 – 2026",
    role: "Full-Stack Developer Intern",
    org: "MOUTUPS",
    status: "COMPLETED",
    bullets: [
      "Engineered responsive React.js interfaces and RESTful Node.js/Express endpoints across agile product sprints.",
      "Implemented JWT authentication flows, role-based access control (RBAC), and structured cloud database schemas.",
      "Participated in code reviews, reusable UI component standardization, and CI/CD deployment checks.",
    ],
  },
  {
    period: "2022 – 2026",
    role: "B.Tech in Computer Science & Engineering",
    org: "Undergraduate Engineering Foundation",
    status: "COMPLETED",
    bullets: [
      "Built full-stack web platforms across React, Next.js, TypeScript, Node.js, Express, MongoDB, and SQLite/Postgres.",
      "Applied computer vision (face-api.js), LLM CI pipelines, and OWASP API authorization patterns under zero-cost constraints.",
    ],
  },
];

export default function HomePage() {
  const payload = projectsData as ProjectsPayload;
  const syncDate = new Date(payload.generatedAt).toISOString().slice(0, 10);

  const featuredProjects = payload.projects.filter((p) => p.category !== "study");
  const uiStudyProjects = payload.projects.filter((p) => p.category === "study");
  const liveCount = payload.projects.filter(
    (p) => p.fde.deploymentStatus.toUpperCase() === "LIVE"
  ).length;
  const curatedOnlyCount = Math.max(0, payload.projects.length - payload.metrics.reposScanned);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      {/* Top Single-Page Header */}
      <header className="sticky top-0 z-30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 bg-[#090b10]/90 backdrop-blur border-b border-[#1c2333]">
        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-white tracking-tight">
              Unnati Gaur
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              GITHUB PAGES · CI DEPLOYED
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
            <a href="#projects" className="hover:text-white transition-colors">
              Projects
            </a>
            <a href="#ui-studies" className="hover:text-white transition-colors">
              UI Studies
            </a>
            <a href="#experience" className="hover:text-white transition-colors">
              Experience
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
            <a
              href="https://github.com/gaurunnati01-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-slate-500"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main className="py-10 sm:py-14 space-y-16">
        {/* Hero / Role Positioning */}
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            <span className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 text-sky-300">
              FULLSTACK DEVELOPER
            </span>
            <span className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 text-emerald-300">
              AI ENGINEER
            </span>
            <span className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 text-amber-300">
              FORWARD DEPLOYED ENGINEER
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              I build fullstack &amp; AI systems that survive outside localhost.
            </h1>
            <p className="max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
              Static-first Next.js portfolio deployed via GitHub Actions, pairing curated engineering write-ups with automated GitHub REST metadata ingestion, schema-checked fallbacks, and live deployments across Vercel, Render, and GitHub Pages.
            </p>
          </div>

          {/* 3-Role Signal Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-mono text-xs text-sky-300 mb-1">FULLSTACK SYSTEMS</div>
              <p className="text-sm text-slate-300">
                React/Next.js, Node/Express APIs, JWT auth, RBAC permissions, and relational data flows.
              </p>
            </div>
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-mono text-xs text-emerald-300 mb-1">AI &amp; VISION</div>
              <p className="text-sm text-slate-300">
                On-device face-api.js inference, Socket.IO AI companions, and rate-limit-safe CI summarization.
              </p>
            </div>
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-mono text-xs text-amber-300 mb-1">OPERATIONAL RIGOR</div>
              <p className="text-sm text-slate-300">
                Smoke gates, integration tests (19/19 Jest + 5/5 node --test), honest limits, and zero client secrets.
              </p>
            </div>
          </div>

          {/* Honest Reconciled Sync Telemetry */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border border-[#1c2333] bg-[#0c0f16] px-4 py-2.5 font-mono text-xs text-slate-400">
            <span>LAST SYNC: {syncDate}</span>
            <span>FEATURED: {featuredProjects.length}</span>
            <span>UI STUDIES: {uiStudyProjects.length}</span>
            <span>LIVE APPS: {liveCount}</span>
            <span>PUBLIC API SYNCED: {payload.metrics.reposScanned}</span>
            <span>CURATED: {curatedOnlyCount}</span>
            <span>
              AI MODE:{" "}
              {payload.metrics.groqCalls > 0
                ? `${payload.metrics.groqCalls} GROQ LLAMA-3.3`
                : "DETERMINISTIC FALLBACK"}
            </span>
          </div>
        </section>

        {/* Featured Engineering Projects */}
        <section id="projects" className="scroll-mt-20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#1c2333] pb-4">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Featured Engineering Projects ({featuredProjects.length})
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Problem and measured outcome upfront; expand any card for architecture, auth, constraints, and trade-offs.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500">
              SOURCE: data/projects.json
            </span>
          </div>

          <div className="space-y-5">
            {featuredProjects.map((project, idx) => (
              <ProjectCard key={project.repo} project={project} index={idx} />
            ))}
          </div>
        </section>

        {/* Collapsible UI Studies & Creative Explorations */}
        {uiStudyProjects.length > 0 && (
          <section id="ui-studies" className="scroll-mt-20">
            <details className="group rounded-xl border border-[#21293a] bg-[#0c0f16]/80">
              <summary className="flex cursor-pointer list-none flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-5 hover:bg-[#10141d] rounded-xl transition-colors">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight flex items-center gap-2">
                    <span>UI Studies, 3D &amp; Motion Explorations ({uiStudyProjects.length})</span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    Interactive Three.js portfolios, GSAP scroll choreography clones, and editorial responsive layouts (expand to inspect).
                  </p>
                </div>
                <span className="font-mono text-xs text-sky-300 shrink-0 group-open:hidden">
                  Expand {uiStudyProjects.length} studies ▾
                </span>
                <span className="font-mono text-xs text-slate-400 shrink-0 hidden group-open:inline">
                  Collapse ▴
                </span>
              </summary>
              <div className="space-y-5 border-t border-[#1c2333] p-5">
                {uiStudyProjects.map((project, idx) => (
                  <ProjectCard key={project.repo} project={project} index={idx} />
                ))}
              </div>
            </details>
          </section>
        )}

        {/* FDE Operating Loop */}
        <section id="operating-loop" className="scroll-mt-20 space-y-5">
          <div className="border-b border-[#1c2333] pb-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              How I Operate — The FDE Loop
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Engineering systems end-to-end from discovery to production observation and honest trade-off tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FDE_LOOP.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#21293a] bg-[#10141d] p-4 space-y-1.5"
              >
                <div className="font-mono text-xs font-semibold text-sky-300">
                  {item.step}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Strip */}
        <section id="experience" className="scroll-mt-20 space-y-5">
          <div className="border-b border-[#1c2333] pb-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Experience &amp; Education
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPERIENCE.map((item) => (
              <div
                key={item.role}
                className="rounded-xl border border-[#21293a] bg-[#10141d] p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-xs text-slate-400">
                      {item.period}
                    </div>
                    <h3 className="text-base font-semibold text-white mt-0.5">
                      {item.role}
                    </h3>
                    <div className="text-sm text-sky-300">{item.org}</div>
                  </div>
                  <span className="font-mono text-[11px] rounded border border-slate-500/40 bg-slate-500/10 px-2 py-0.5 text-slate-300">
                    {item.status}
                  </span>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-300 list-disc pl-4">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Recruiter-Focused Contact Footer */}
        <footer
          id="contact"
          className="scroll-mt-20 rounded-xl border border-[#21293a] bg-[#10141d] p-6 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-white">Get in Touch</h2>
              <p className="text-sm text-slate-300">
                Open to Fullstack, AI &amp; Forward Deployed Engineer roles · Based in India (IST) · Open to remote &amp; relocation.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm shrink-0">
              <a
                href="mailto:gaurunnati01@gmail.com"
                className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 font-medium text-emerald-200 hover:bg-emerald-500/20 transition-colors"
              >
                gaurunnati01@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/unnatigaur01-developer"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-sky-500/40 bg-sky-500/10 px-3.5 py-2 font-medium text-sky-200 hover:bg-sky-500/20 transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/gaurunnati01-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-[#2b354b] bg-[#151b26] px-3.5 py-2 font-medium text-slate-200 hover:border-slate-500 transition-colors"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="border-t border-[#1c2333] pt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-500">
            <span>Unnati Gaur · Next.js Static Export + GitHub Actions</span>
            <a
              href="https://github.com/gaurunnati01-dev/gaurunnati01-dev.github.io/blob/main/RUNBOOK.md"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              Operational Runbook (RUNBOOK.md) ↗
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
