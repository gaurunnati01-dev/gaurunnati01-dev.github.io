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
    detail: "Lock explicit success metrics, budget/free-tier ceilings, and failure budgets before coding.",
  },
  {
    step: "03. Design",
    detail: "Choose static-first, zero-lock-in architectures with deterministic fallbacks for every upstream API.",
  },
  {
    step: "04. Build",
    detail: "Ship modular fullstack and AI pipelines backed by automated schema checks and unit tests.",
  },
  {
    step: "05. Deploy",
    detail: "Automate CI/CD builds with pre-deploy smoke gates and documented rollback paths.",
  },
  {
    step: "06. Observe",
    detail: "Emit structured build telemetry, track cache hit rates, and surface ingestion fallback state.",
  },
  {
    step: "07. Adopt",
    detail: "Optimize for real user speed—clean typography, single-page scannability, zero client bloat.",
  },
  {
    step: "08. Learn",
    detail: "Document what works badly in production, write runbooks, and iterate on measured gaps.",
  },
];

const EXPERIENCE = [
  {
    period: "2025 – 2026",
    role: "Full-Stack Developer Intern",
    org: "MOUTUPS",
    status: "COMPLETED",
    bullets: [
      "Shipped full-stack web features across React.js frontends and Node.js/Express REST backends in agile product sprints.",
      "Implemented authentication flows, role-based access guards, and cloud-hosted database schemas.",
      "Contributed reusable UI components, participated in code reviews, and supported CI/CD deployments.",
    ],
  },
  {
    period: "2022 – 2026",
    role: "B.Tech Computer Science & Engineering",
    org: "Self-Directed Fullstack & AI Systems (2023–2025 Intensive)",
    status: "COMPLETED",
    bullets: [
      "Built and deployed production-facing applications across React/Next.js, Node.js, Python ML pipelines, and browser computer vision.",
      "Focused on practical engineering constraints: zero-cost cloud hosting, latency trade-offs, and automated GitHub CI workflows.",
    ],
  },
];

export default function HomePage() {
  const payload = projectsData as ProjectsPayload;
  const syncDate = new Date(payload.generatedAt).toISOString().slice(0, 10);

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
              GITHUB PAGES · AUTO-SYNCED
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300">
            <a href="#projects" className="hover:text-white transition-colors">
              Evidence
            </a>
            <a href="#operating-loop" className="hover:text-white transition-colors">
              FDE Loop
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
              This portfolio updates itself from my GitHub repositories on every push and weekly
              schedule via GitHub Actions, caches Groq Llama 3.3 summaries by commit SHA in Git,
              degrades cleanly without breaking builds, and discloses honest failure modes for
              every project below.
            </p>
          </div>

          {/* 3-Role Signal Grid + Live CI Telemetry */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-mono text-xs text-sky-300 mb-1">FULLSTACK PROOF</div>
              <p className="text-sm text-slate-300">
                React/Next.js, Node/Express, WebSockets, auth, and static-first CI architectures.
              </p>
            </div>
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-mono text-xs text-emerald-300 mb-1">AI ENGINEERING PROOF</div>
              <p className="text-sm text-slate-300">
                Schema-validated LLM pipelines, browser CV inference, and ML anomaly classification.
              </p>
            </div>
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-mono text-xs text-amber-300 mb-1">FDE PROOF</div>
              <p className="text-sm text-slate-300">
                Smoke gates, SHA caching, hard fallbacks, runbooks, and explicit limitation logs.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border border-[#1c2333] bg-[#0c0f16] px-4 py-2.5 font-mono text-xs text-slate-400">
            <span>LAST SYNC: {syncDate}</span>
            <span>REPOS SCANNED: {payload.metrics.reposScanned}</span>
            <span>SHA CACHE HITS: {payload.metrics.cacheHits}</span>
            <span>GROQ CALLS: {payload.metrics.groqCalls}</span>
            <span>FALLBACKS: {payload.metrics.fallbacks}</span>
          </div>
        </section>

        {/* Projects Section — Non-Negotiable FDE Evidence Structure */}
        <section id="projects" className="scroll-mt-20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#1c2333] pb-4">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Verified Project Evidence ({payload.projects.length})
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Every system documented across Problem → Constraints → Build → Measure → What It Does Badly → Deployment Status.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-500">
              SOURCE: data/projects.json
            </span>
          </div>

          <div className="space-y-5">
            {payload.projects.map((project, idx) => (
              <ProjectCard key={project.repo} project={project} index={idx} />
            ))}
          </div>
        </section>

        {/* FDE Operating Loop */}
        <section id="operating-loop" className="scroll-mt-20 space-y-5">
          <div className="border-b border-[#1c2333] pb-4">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              How I Operate — The FDE Loop
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Engineering systems end-to-end from problem discovery to production observation and iteration.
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
              Experience &amp; Foundation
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
                  <span className="font-mono text-[11px] rounded border border-sky-500/40 bg-sky-500/10 px-2 py-0.5 text-sky-300">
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

        {/* Direct Contact Footer */}
        <footer
          id="contact"
          className="scroll-mt-20 rounded-xl border border-[#21293a] bg-[#10141d] p-6 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">Direct Contact</h2>
              <p className="text-sm text-slate-400 mt-1">
                Zero contact-form backend dependencies. Reach out directly for Fullstack, AI, or FDE roles.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm">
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
                className="rounded-md border border-[#2b354b] bg-[#151b26] px-3.5 py-2 font-medium text-slate-200 hover:border-slate-500 transition-colors"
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

          <div className="pt-3 border-t border-[#1c2333] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
            <span>HOSTED ON GITHUB PAGES · STATIC EXPORT · ZERO CLIENT SECRETS</span>
            <span>© {new Date().getFullYear()} UNNATI GAUR</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
