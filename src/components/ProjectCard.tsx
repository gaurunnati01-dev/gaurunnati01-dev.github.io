import type { PortfolioProject } from "@/types/portfolio";

function statusStyles(status: string) {
  const normalized = status.toUpperCase();
  if (normalized === "SHIPPED") {
    return "border-emerald-500/40 bg-emerald-500/10 text-emerald-300";
  }
  if (normalized === "ACTIVE") {
    return "border-sky-500/40 bg-sky-500/10 text-sky-300";
  }
  return "border-amber-500/40 bg-amber-500/10 text-amber-300";
}

function sourceLabel(source: string) {
  switch (source) {
    case "verified-override":
      return "VERIFIED EVIDENCE";
    case "groq":
      return "GROQ LLAMA-3.3 SUMMARY";
    case "cached-stale":
      return "CACHED AI SUMMARY";
    default:
      return "METADATA FALLBACK";
  }
}

export function ProjectCard({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  const { fde } = project;
  const evidenceItems = [
    { label: "01. Problem", value: fde.problem },
    { label: "02. Constraints", value: fde.constraints },
    { label: "03. What I Built", value: fde.build },
    { label: "04. How I Measured It", value: fde.measure },
    { label: "05. What It Does Badly", value: fde.limitations, highlight: true },
    {
      label: "06. Deployment Status",
      value: `${fde.deploymentStatus}${
        project.liveUrl ? ` — Live at ${project.liveUrl}` : " — Source & documentation hosted on GitHub"
      }`,
    },
  ];

  return (
    <article className="rounded-xl border border-[#21293a] bg-[#10141d] p-5 sm:p-6 transition-colors hover:border-slate-600">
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

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200 hover:bg-sky-500/20 transition-colors"
            >
              Live Deploy ↗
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
              {project.repoUrl || "source private"}
            </span>
          )}
        </div>
      </div>

      {/* Optional Live Project Screenshot */}
      {project.image && (
        <div className="mt-4 overflow-hidden rounded-lg border border-[#1c2333] bg-[#0c0f16]">
          <div className="flex items-center justify-between border-b border-[#1c2333] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <span>{project.liveUrl ? "Live Deployment Screenshot" : "Verified Homepage Screenshot"}</span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-300 hover:text-sky-200 transition-colors"
              >
                {project.liveUrl} ↗
              </a>
            )}
          </div>
          <img
            src={project.image}
            alt={`${project.title} live deployment screenshot`}
            loading="lazy"
            className="w-full max-h-72 object-cover object-top"
          />
        </div>
      )}

      {/* Non-negotiable 6-part FDE Evidence Grid */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {evidenceItems.map((item) => (
          <div
            key={item.label}
            className={`rounded-lg border p-3.5 ${
              item.highlight
                ? "border-amber-500/25 bg-amber-950/15"
                : "border-[#1c2333] bg-[#0c0f16]"
            }`}
          >
            <div
              className={`font-mono text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${
                item.highlight ? "text-amber-300" : "text-slate-400"
              }`}
            >
              {item.label}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Stack + Ingestion Provenance Footer */}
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
          <span>SHA {project.latestSha.slice(0, 7)}</span>
        </div>
      </div>
    </article>
  );
}
