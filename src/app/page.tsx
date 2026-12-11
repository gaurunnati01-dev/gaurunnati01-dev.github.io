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
    period: "Aug. 2025 – Oct. 2026",
    role: "Full-Stack Intern",
    org: "Moutups · Bangalore, India",
    status: "COMPLETED",
    bullets: [
      "Built and maintained 5+ responsive UI components and features for B2B and B2C portals using React and React Native.",
      "Developed frontend screens and backend integrations for a live Progressive Web App (PWA) and a job recruiter application.",
      "Built 7+ backend services and API integrations with Node.js, Express, and Python, connecting frontend flows to SQL data.",
      "Fixed 50+ bugs and improved performance of JavaScript and AWS-based features by 95%; worked across product, QA, and design releases.",
    ],
  },
  {
    period: "Aug. 2022 – May 2026",
    role: "B.Tech in Computer Science & Engineering",
    org: "Dr. A.P.J. Abdul Kalam Technical University, Uttar Pradesh, Lucknow",
    status: "CGPA 7.45/10",
    bullets: [
      "CGPA: 7.45 / 10 (74.5%, First Division) — Coursework: DSA, Databases (DBMS), OS, Computer Networks, Software Engineering, and ML.",
      "Built full-stack platforms across React, Next.js, TypeScript, Node.js/Express, Python, MongoDB, SQL, browser CV (face-api.js, MediaPipe), and GitHub Actions.",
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
            <span className="font-display font-semibold text-white tracking-tight">
              Unnati Gaur
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-comic text-[11px] rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              GitHub Pages · CI Deployed
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-300 font-arial">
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
              className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 font-display text-xs text-slate-200 hover:border-slate-500"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      <main className="py-10 sm:py-14 space-y-16">
        {/* Hero / Role Positioning */}
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2 font-comic text-xs">
            <span className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 text-purple-300">
              SDE / Software Engineer
            </span>
            <span className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 text-sky-300">
              Fullstack Developer
            </span>
            <span className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 text-emerald-300">
              AI Engineer
            </span>
            <span className="rounded border border-[#2b354b] bg-[#10141d] px-2.5 py-1 text-amber-300">
              Forward Deployed Engineer (FDE)
            </span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              I build fullstack &amp; AI systems that survive outside localhost.
            </h1>
            <p className="max-w-3xl font-arial text-base sm:text-lg text-slate-300 leading-relaxed">
              B.Tech CSE &apos;26 graduate &amp; former Full-Stack Intern at Moutups (completed), targeting full-time <strong className="text-white font-medium">SDE</strong>, <strong className="text-white font-medium">Fullstack Developer</strong>, <strong className="text-white font-medium">AI Engineer</strong>, and <strong className="text-white font-medium">FDE</strong> roles. Static-first Next.js portfolio pairing curated engineering write-ups with automated GitHub REST metadata ingestion, schema-checked fallbacks, and live deployments.
            </p>
          </div>

          {/* 3-Role Signal Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-display font-semibold text-xs text-sky-300 mb-1">SDE &amp; Fullstack Systems</div>
              <p className="font-arial text-sm text-slate-300">
                React/Next.js, Node/Express &amp; Python APIs, JWT auth, RBAC permissions, and relational data flows.
              </p>
            </div>
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-display font-semibold text-xs text-emerald-300 mb-1">AI &amp; Vision Engineering</div>
              <p className="font-arial text-sm text-slate-300">
                On-device face-api.js inference, Socket.IO AI companions, and rate-limit-safe CI summarization.
              </p>
            </div>
            <div className="rounded-lg border border-[#21293a] bg-[#10141d] p-4">
              <div className="font-display font-semibold text-xs text-amber-300 mb-1">FDE &amp; Operational Rigor</div>
              <p className="font-arial text-sm text-slate-300">
                Smoke gates, integration tests (19/19 Jest + 5/5 node --test), honest limits, and zero client secrets.
              </p>
            </div>
          </div>

          {/* Honest Reconciled Sync Telemetry */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border border-[#1c2333] bg-[#0c0f16] px-4 py-2.5 font-arial text-xs text-slate-400">
            <span>Last Sync: {syncDate}</span>
            <span>Featured: {featuredProjects.length}</span>
            <span>UI Studies: {uiStudyProjects.length}</span>
            <span>Live Apps: {liveCount}</span>
            <span>Public API Synced: {payload.metrics.reposScanned}</span>
            <span>Curated: {curatedOnlyCount}</span>
            <span>
              AI Mode:{" "}
              {payload.metrics.groqCalls > 0
                ? `${payload.metrics.groqCalls} Groq Llama-3.3`
                : "Deterministic Fallback"}
            </span>
          </div>
        </section>

        {/* Featured Engineering Projects */}
        <section id="projects" className="scroll-mt-20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#1c2333] pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-white tracking-tight">
                Featured Engineering Projects ({featuredProjects.length})
              </h2>
              <p className="font-arial text-sm text-slate-400 mt-1">
                Problem and measured outcome upfront; expand any card for architecture, auth, constraints, and trade-offs.
              </p>
            </div>
            <span className="font-comic text-xs text-slate-500">
              Source: data/projects.json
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
                <span className="font-comic text-xs text-sky-300 shrink-0 group-open:hidden">
                  Expand {uiStudyProjects.length} studies ▾
                </span>
                <span className="font-comic text-xs text-slate-400 shrink-0 hidden group-open:inline">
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
            <h2 className="font-display text-2xl font-bold text-white tracking-tight">
              How I Operate — The FDE Loop
            </h2>
            <p className="font-arial text-sm text-slate-400 mt-1">
              Engineering systems end-to-end from discovery to production observation and honest trade-off tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {FDE_LOOP.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#21293a] bg-[#10141d] p-4 space-y-1.5"
              >
                <div className="font-display text-xs font-semibold text-sky-300">
                  {item.step}
                </div>
                <p className="font-arial text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Strip */}
        <section id="experience" className="scroll-mt-20 space-y-5">
          <div className="border-b border-[#1c2333] pb-4">
            <h2 className="font-display text-2xl font-bold text-white tracking-tight">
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
                    <div className="font-arial text-xs text-slate-400">
                      {item.period}
                    </div>
                    <h3 className="font-display text-base font-semibold text-white mt-0.5">
                      {item.role}
                    </h3>
                    <div className="font-arial text-sm text-sky-300">{item.org}</div>
                  </div>
                  <span className="font-comic text-[11px] rounded border border-slate-500/40 bg-slate-500/10 px-2 py-0.5 text-slate-300">
                    {item.status}
                  </span>
                </div>
                <ul className="space-y-1.5 font-arial text-sm text-slate-300 list-disc pl-4">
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
              <h2 className="font-display text-xl font-bold text-white">Get in Touch</h2>
              <p className="font-arial text-sm text-slate-300">
                Open to full-time SDE, Fullstack Developer, AI Engineer &amp; Forward Deployed Engineer (FDE) roles · Completed Full-Stack Internship (Moutups) · Available immediately (no notice period) · Aligarh, UP · Open to relocation (Bangalore / pan-India).
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs sm:text-sm shrink-0">
              <a
                href="/Unnati_Gaur_Resume.pdf"
                download="Unnati_Gaur_Resume.pdf"
                className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 font-medium text-amber-200 hover:bg-amber-500/20 transition-colors"
              >
                Download Resume (PDF) ↓
              </a>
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

          <div className="border-t border-[#1c2333] pt-3 flex flex-wrap items-center justify-between gap-2 font-arial text-xs text-slate-500">
            <span>Unnati Gaur · Next.js Static Export + GitHub Actions</span>
            <span className="font-comic text-slate-400">SF Pro Display · Comic Sans · Arial</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
