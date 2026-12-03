export interface FdeEvidence {
  tagline: string;
  problem: string;
  constraints: string;
  build: string;
  measure: string;
  limitations: string;
  deploymentStatus: "SHIPPED" | "ACTIVE" | "BUILDING" | string;
}

export interface PortfolioProject {
  repo: string;
  title: string;
  rank: number;
  repoUrl: string;
  liveUrl: string | null;
  image?: string | null;
  stack: string[];
  pushedAt: string;
  latestSha: string;
  summarySource: "verified-override" | "groq" | "cached-stale" | "fallback" | string;
  fde: FdeEvidence;
}

export interface ProjectsPayload {
  generatedAt: string;
  owner: string;
  metrics: {
    reposScanned: number;
    cacheHits: number;
    groqCalls: number;
    fallbacks: number;
    githubApiAvailable: boolean;
    durationMs: number;
  };
  projects: PortfolioProject[];
}
