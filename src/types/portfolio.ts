export interface FdeEvidence {
  tagline: string;
  problem: string;
  constraints: string;
  build: string;
  measure: string;
  limitations: string;
  deploymentStatus: "LIVE" | "CODE ONLY" | "PRIVATE / ARCHIVE" | string;
}

export interface PortfolioProject {
  repo: string;
  title: string;
  category?: "featured" | "study";
  rank: number;
  repoUrl: string | null;
  liveUrl: string | null;
  image?: string | null;
  coldStartNote?: string | null;
  stack: string[];
  pushedAt: string;
  latestSha: string;
  summarySource: "curated-override" | "groq" | "cached-stale" | "fallback" | string;
  fde: FdeEvidence;
}

export interface ProjectsPayload {
  generatedAt: string;
  owner: string;
  metrics: {
    reposScanned: number;
    curatedCount: number;
    cacheHits: number;
    groqCalls: number;
    fallbacks: number;
    lastFallbackReason?: string | null;
    githubApiAvailable: boolean;
    durationMs: number;
  };
  projects: PortfolioProject[];
}
