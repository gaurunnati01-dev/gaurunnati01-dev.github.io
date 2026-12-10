import type { PortfolioProject } from "@/types/portfolio";

function statusStyles(status: string) {
  const normalized = status.toUpperCase();
  if (normalized === "LIVE" || normalized === "SHIPPED") {
    return "border-emerald-500/40 bg-emerald-500/10 text-emerald-300";
  }
  if (normalized === "CODE ONLY") {
    return "border-sky-500/40 bg-sky-500/10 text-sky-300";
  }
  return "border-slate-500/40 bg-slate-500/10 text-slate-300";
}

function sourceLabel(source: string) {
  switch (source) {
    case "curated-override":
    case "verified-override":
      return "CURATED WRITE-UP";
    case "groq":
      return "GROQ LLAMA-3.3 SUMMARY";
    case "cached-stale":
      return "CACHED AI SUMMARY";
    default:
      return "GITHUB METADATA FALLBACK";
  }
}

function formatCommitRef(sha: string) {
  return /^[0-9a-f]{40}$/i.test(sha) ? `SHA ${sha.slice(0, 7)}` : "Manual Manifest";
}

export function ProjectCard({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  const { fde } = project;
  const isRenderColdStart =
    Boolean(project.coldStartNote) ||
    Boolean(project.liveUrl && project.liveUrl.includes("onrender.com"));

  const detailItems = [
    { label: "01. Constraints", value: fde.constraints },
    { label: "02. Architecture & Build", value: fde.build },
    { label: "03. How It Was Measured", value: fde.measure },
    { label: "04. Known Limitations", value: fde.limitations, highlight: true },
  ];

  return (
    <article
      className="card-lift animate-fade-up rounded-xl border border-[#21293a] bg-[#10141d] p-5 sm:p-6 hover:border-slate-500/70"
      style={{ animationDelay: `${Math.min(index * 70, 350)}ms` }}
    >
      {/* Card Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-[#1c2333] pb-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-slate-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
              {project.title}
            </h3>
            <span
              className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded border ${statusStyles(
                fde.deploymentStatus
              )}`}
            >
              {fde.deploymentStatus.toUpperCase()}
            </span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{fde.tagline}</p>
        </div>

        <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20 transition-colors"
              >
                Live Demo ↗
              </a>
            )}
            {project.repoUrl && project.repoUrl.startsWith("http") ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#2b354b] bg-[#151b26] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-500 transition-colors"
              >
                Source Repo ↗
              </a>
            ) : (
              <span className="inline-flex items-center rounded-md border border-[#2b354b] bg-[#151b26] px-3 py-1.5 font-mono text-xs text-slate-400">
                Archive / Private Source
              </span>
            )}
          </div>
          {isRenderColdStart && (
            <span className="font-mono text-[10px] text-amber-300/90">
              {project.coldStartNote || "First load ~40s (Render free tier)"}
            </span>
          )}
        </div>
      </div>

      {/* Preserved Height Screenshot Preview */}
      {project.image && (
        <div className="mt-4 overflow-hidden rounded-lg border border-[#1c2333] bg-[#0c0f16]">
          <div className="flex items-center justify-between border-b border-[#1c2333] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <span>{project.liveUrl ? "Live Deployment Screenshot" : "Homepage Screenshot"}</span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 hover:text-sky-200 transition-colors truncate max-w-[240px] sm:max-w-none"
              >
                {project.liveUrl} ↗
              </a>
            )}
          </div>
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            className="w-full max-h-72 object-cover object-top"
          />
        </div>
      )}

      {/* Concise Scannable Summary (Problem + Key Result) */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-lg border border-[#1c2333] bg-[#0c0f16] p-3.5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Problem Solved
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">{fde.problem}</p>
        </div>
        <div className="rounded-lg border border-[#1c2333] bg-[#0c0f16] p-3.5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-1">
            Result &amp; Verification
          </div>
          <p className="text-sm text-slate-200 leading-relaxed">{fde.measure}</p>
        </div>
      </div>

      {/* Expandable Deep Engineering Breakdown (Progressive Disclosure) */}
      <details className="group mt-3 rounded-lg border border-[#1c2333] bg-[#0c0f16]/70">
        <summary className="flex cursor-pointer list-none items-center justify-between px-3.5 py-2.5 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white transition-colors">
          <span>Architecture, Constraints &amp; Known Limitations</span>
          <span className="text-slate-500 group-open:rotate-180 transition-transform">▾</span>
        </summary>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-[#1c2333] p-3.5">
          {detailItems.map((item) => (
            <div
              key={item.label}
              className={`rounded-lg border p-3 ${
                item.highlight
                  ? "border-amber-500/25 bg-amber-950/15"
                  : "border-[#1c2333] bg-[#0c0f16]"
              }`}
            >
              <div
                className={`font-mono text-[11px] font-semibold uppercase tracking-wider mb-1 ${
                  item.highlight ? "text-amber-300" : "text-slate-400"
                }`}
              >
                {item.label}
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{item.value}</p>
            </div>
          ))}
        </div>
      </details>

      {/* Stack + Honest Provenance Footer */}
      <div className="mt-4 pt-3.5 border-t border-[#1c2333] flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[11px] rounded bg-[#151b26] border border-[#232c3f] px-2 py-0.5 text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="font-mono text-[11px] text-slate-500 flex items-center gap-2">
          <span>{sourceLabel(project.summarySource)}</span>
          <span>·</span>
          <span>{formatCommitRef(project.latestSha)}</span>
        </div>
      </div>
    </article>
  );
}
