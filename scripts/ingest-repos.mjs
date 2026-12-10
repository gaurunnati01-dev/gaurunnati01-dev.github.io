import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "meta-llama/llama-4-scout-17b-16e-instruct",
];
const MAX_README_CHARS = 2500;
const MAX_PROJECTS = 12;
const REQUEST_TIMEOUT_MS = 15000;

const REQUIRED_FDE_FIELDS = [
  "tagline",
  "problem",
  "constraints",
  "build",
  "measure",
  "limitations",
  "deploymentStatus",
];

/**
 * Strip markdown formatting, badges, headings, HTML tags, and code fences,
 * then return the first clean prose sentence from a README.
 */
export function extractFirstSentence(markdown = "") {
  if (!markdown || typeof markdown !== "string") return "";

  const withoutFrontmatter = markdown.replace(/^---[\s\S]*?---\s*/m, "");
  const withoutCode = withoutFrontmatter.replace(/```[\s\S]*?```/g, " ");
  const lines = withoutCode.split(/\r?\n/);

  const proseLines = [];
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith("#")) continue; // headings
    if (line.startsWith("[![") || line.startsWith("![")) continue; // badges/images
    if (/^<[^>]+>$/.test(line)) continue; // standalone HTML tag lines
    if (/^[-*_]{3,}$/.test(line)) continue; // horizontal rules
    if (/^\|.*\|$/.test(line)) continue; // markdown tables

    const cleaned = line
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]+>/g, "")
      .replace(/[`*_~>]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    if (cleaned.length >= 20) {
      proseLines.push(cleaned);
      break;
    }
  }

  if (proseLines.length === 0) return "";
  const firstBlock = proseLines[0];
  const sentenceMatch = firstBlock.match(/^(.+?[.!?])(?:\s|$)/);
  const sentence = sentenceMatch ? sentenceMatch[1] : firstBlock;
  return sentence.length > 220 ? `${sentence.slice(0, 217).trim()}...` : sentence;
}

/**
 * Validate that an AI-generated object contains all required FDE fields.
 */
export function validateFdePayload(candidate) {
  if (!candidate || typeof candidate !== "object") return false;
  return REQUIRED_FDE_FIELDS.every(
    (key) => typeof candidate[key] === "string" && candidate[key].trim().length > 0
  );
}

/**
 * Deterministic fallback when Groq is unavailable, rate-limited, or returns invalid output.
 * Never invents metrics; falls back to GitHub description or README first sentence.
 */
export function buildFallbackFde(repo, readmeText = "") {
  const repoDesc = typeof repo.description === "string" ? repo.description.trim() : "";
  const readmeFirst = extractFirstSentence(readmeText);
  const summary =
    repoDesc ||
    readmeFirst ||
    "Repository hosted on GitHub; detailed architectural README pending.";

  const stackLabel = repo.language || "Web / Software";
  const hasHomepage = Boolean(repo.homepage && repo.homepage.trim());

  return {
    tagline: summary,
    problem: summary,
    constraints: `Public GitHub repository (${stackLabel}); built under zero-cost open-source/free-tier constraints.`,
    build: `Implemented in ${stackLabel}${repo.topics?.length ? ` (${repo.topics.join(", ")})` : ""} and published to GitHub.`,
    measure:
      "Runtime benchmarks not yet instrumented in repository README.",
    limitations:
      "Metadata fallback summary used (AI summarization skipped or unavailable); see repository README for details.",
    deploymentStatus: hasHomepage ? "LIVE" : "CODE ONLY",
  };
}

/**
 * Safely read JSON file from disk, returning fallbackValue on ENOENT or parse error.
 */
function readJsonSafe(filePath, fallbackValue) {
  try {
    if (!fs.existsSync(filePath)) return fallbackValue;
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return fallbackValue;
  }
}

/**
 * Call Groq API (Llama 3.3 70B) with strict JSON schema & anti-hallucination prompt.
 * Retries once on 429/5xx, never throws on error.
 */
export async function summarizeWithGroq({ repo, readmeText, apiKey, fetchImpl = fetch }) {
  if (!apiKey || !apiKey.trim()) {
    return { ok: false, reason: "missing_api_key" };
  }

  const truncatedReadme = (readmeText || "").slice(0, MAX_README_CHARS);
  const systemPrompt = [
    "You are a ruthlessly factual Forward Deployed Engineer summarizing a GitHub repository for a technical hiring manager.",
    "Return strictly valid JSON with keys: tagline, problem, constraints, build, measure, limitations, deploymentStatus.",
    "deploymentStatus must be one of: LIVE, CODE ONLY, PRIVATE / ARCHIVE.",
    "CRITICAL ANTI-HALLUCINATION RULE: Never invent metrics, percentages, user counts, or latency numbers not explicitly written in the README.",
    "If no measurements appear in the README, write: 'Not yet instrumented in repository README.' for the measure field.",
    "limitations must honestly name concrete engineering trade-offs, missing tests, or scaling limits.",
    "Keep each field concise (1-2 sentences max).",
  ].join(" ");

  const userPrompt = JSON.stringify({
    repository: repo.full_name,
    description: repo.description || "",
    primary_language: repo.language || "Unknown",
    topics: repo.topics || [],
    homepage: repo.homepage || null,
    readme_excerpt: truncatedReadme,
  });

  let lastReason = "exhausted_retries";
  let usedModel = GROQ_MODELS[0];

  for (const modelId of GROQ_MODELS) {
    usedModel = modelId;
    const maxAttempts = 2;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const response = await fetchImpl(GROQ_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey.trim()}`,
          },
          body: JSON.stringify({
            model: modelId,
            temperature: 0.2,
            max_tokens: 550,
            response_format: { type: "json_object" },
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
          }),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });

        if (response.status === 429 || response.status >= 500) {
          lastReason = `http_${response.status}`;
          if (attempt < maxAttempts) {
            await new Promise((r) => setTimeout(r, 1500 * attempt));
            continue;
          }
          return { ok: false, reason: lastReason };
        }

        if (response.status === 404) {
          const errJson = await response.json().catch(() => ({}));
          lastReason = `http_404:${errJson?.error?.code || modelId}`;
          break; // try next model in GROQ_MODELS
        }

        if (!response.ok) {
          const errJson = await response.json().catch(() => ({}));
          return { ok: false, reason: `http_${response.status}:${errJson?.error?.code || "error"}` };
        }

        const data = await response.json();
        const content = data?.choices?.[0]?.message?.content;
        if (!content) return { ok: false, reason: "empty_content" };

        const parsed = JSON.parse(content);
        if (!validateFdePayload(parsed)) {
          return { ok: false, reason: "invalid_schema" };
        }

        const normalizedStatus = ["LIVE", "CODE ONLY", "PRIVATE / ARCHIVE"].includes(
          String(parsed.deploymentStatus).toUpperCase()
        )
          ? String(parsed.deploymentStatus).toUpperCase()
          : repo.homepage
            ? "LIVE"
            : "CODE ONLY";

        return {
          ok: true,
          model: usedModel,
          fde: {
            tagline: parsed.tagline.trim(),
            problem: parsed.problem.trim(),
            constraints: parsed.constraints.trim(),
            build: parsed.build.trim(),
            measure: parsed.measure.trim(),
            limitations: parsed.limitations.trim(),
            deploymentStatus: normalizedStatus,
          },
        };
      } catch (err) {
        lastReason = err?.name || "request_error";
        if (attempt < maxAttempts) {
          await new Promise((r) => setTimeout(r, 1000 * attempt));
          continue;
        }
        return { ok: false, reason: lastReason };
      }
    }
  }

  return { ok: false, reason: lastReason };
}

async function fetchGitHubJson(url, token, fetchImpl) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "gaurunnati01-dev-portfolio-ingestor",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetchImpl(url, {
    headers,
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} on ${url}`);
  }
  return res.json();
}

async function fetchRepoReadme(fullName, token, fetchImpl) {
  try {
    const headers = {
      Accept: "application/vnd.github.raw+json",
      "User-Agent": "gaurunnati01-dev-portfolio-ingestor",
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetchImpl(`https://api.github.com/repos/${fullName}/readme`, {
      headers,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return "";
    return await res.text();
  } catch {
    return "";
  }
}

async function fetchLatestCommitSha(repo, token, fetchImpl) {
  try {
    const branch = repo.default_branch || "main";
    const commit = await fetchGitHubJson(
      `https://api.github.com/repos/${repo.full_name}/commits/${encodeURIComponent(branch)}`,
      token,
      fetchImpl
    );
    if (commit?.sha) return commit.sha;
  } catch {
    // fallback if branch commit lookup fails
  }
  return repo.pushed_at || "unknown-sha";
}

/**
 * Main ingestion orchestrator.
 * Reads data/cache.json keyed by each repo's latest commit SHA, fetches stale entries,
 * applies hard AI fallback, merges verified overrides, and writes cache.json & projects.json.
 */
export async function ingestRepositories({
  rootDir = process.cwd(),
  username = process.env.GITHUB_USERNAME || "gaurunnati01-dev",
  githubToken = process.env.GITHUB_TOKEN || "",
  groqApiKey = process.env.GROQ_API_KEY || "",
  forceRefresh = process.env.FORCE_REFRESH === "true",
  fetchImpl = fetch,
} = {}) {
  const startedAt = Date.now();
  const dataDir = path.join(rootDir, "data");
  const cachePath = path.join(dataDir, "cache.json");
  const overridesPath = path.join(dataDir, "overrides.json");
  const outputPath = path.join(dataDir, "projects.json");

  fs.mkdirSync(dataDir, { recursive: true });

  const cache = readJsonSafe(cachePath, {});
  const overrides = readJsonSafe(overridesPath, { pinned: [], excludeRepos: [] });
  const excludedSet = new Set(overrides.excludeRepos || []);
  const pinnedList = Array.isArray(overrides.pinned) ? overrides.pinned : [];
  const pinnedByRepo = new Map(pinnedList.map((item) => [item.repo, item]));

  const metrics = {
    reposScanned: 0,
    curatedCount: pinnedList.length,
    cacheHits: 0,
    groqCalls: 0,
    fallbacks: 0,
    lastFallbackReason: null,
    githubApiAvailable: true,
  };

  let fetchedRepos = [];
  try {
    const rawRepos = await fetchGitHubJson(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
      githubToken,
      fetchImpl
    );
    if (Array.isArray(rawRepos)) {
      fetchedRepos = rawRepos.filter(
        (r) =>
          !r.fork &&
          !r.archived &&
          !excludedSet.has(r.name) &&
          r.name !== username &&
          r.name !== `${username}.github.io`
      );
    }
  } catch (err) {
    metrics.githubApiAvailable = false;
    console.warn(`[ingest] GitHub API degraded (${err.message}); using cached/pinned data.`);
  }

  // Prioritize repos tagged "portfolio", pinned repos, or most recently pushed
  fetchedRepos.sort((a, b) => {
    const aPinned = pinnedByRepo.has(a.full_name) ? 0 : 1;
    const bPinned = pinnedByRepo.has(b.full_name) ? 0 : 1;
    if (aPinned !== bPinned) return aPinned - bPinned;

    const aTopic = (a.topics || []).includes("portfolio") ? 0 : 1;
    const bTopic = (b.topics || []).includes("portfolio") ? 0 : 1;
    if (aTopic !== bTopic) return aTopic - bTopic;

    return new Date(b.pushed_at || 0).getTime() - new Date(a.pushed_at || 0).getTime();
  });

  const discoveredProjects = [];

  for (const repo of fetchedRepos.slice(0, MAX_PROJECTS)) {
    metrics.reposScanned += 1;
    const key = repo.full_name;
    const latestSha = await fetchLatestCommitSha(repo, githubToken, fetchImpl);
    const cached = cache[key];

    const isCacheFresh =
      cached &&
      cached.sha === latestSha &&
      cached.source === "groq" &&
      validateFdePayload(cached.fde) &&
      !forceRefresh;

    let fdeSummary;
    let source = "fallback";

    if (isCacheFresh) {
      metrics.cacheHits += 1;
      fdeSummary = cached.fde;
      source = cached.source;
    } else {
      const readmeText = await fetchRepoReadme(key, githubToken, fetchImpl);
      const groqResult = await summarizeWithGroq({
        repo,
        readmeText,
        apiKey: groqApiKey,
        fetchImpl,
      });

      if (groqResult.ok) {
        metrics.groqCalls += 1;
        fdeSummary = groqResult.fde;
        source = "groq";
      } else {
        metrics.fallbacks += 1;
        metrics.lastFallbackReason = groqResult.reason || "fallback";
        // Preserve any prior cached Groq summary for this repo if available, else deterministic fallback
        if (cached && validateFdePayload(cached.fde) && cached.source === "groq") {
          fdeSummary = cached.fde;
          source = "cached-stale";
        } else {
          fdeSummary = buildFallbackFde(repo, readmeText);
          source = "fallback";
        }
        console.warn(`[ingest] Fallback applied for ${key} (reason: ${groqResult.reason})`);
      }

      cache[key] = {
        sha: latestSha,
        updatedAt: new Date().toISOString(),
        source,
        fallbackReason: source === "groq" ? null : groqResult.reason,
        model: source === "groq" ? groqResult.model || GROQ_MODELS[0] : null,
        fde: fdeSummary,
      };
    }

    const override = pinnedByRepo.get(key);
    discoveredProjects.push({
      repo: key,
      title: override?.title || repo.name,
      category: override?.category || "study",
      rank: override?.rank ?? 50,
      repoUrl: override && "repoUrl" in override ? override.repoUrl : repo.html_url,
      liveUrl: override?.liveUrl ?? (repo.homepage || null),
      image: override?.image ?? null,
      coldStartNote: override?.coldStartNote ?? null,
      stack: override?.stack || [repo.language, ...(repo.topics || [])].filter(Boolean),
      pushedAt: repo.pushed_at || new Date().toISOString(),
      latestSha,
      summarySource: override ? "curated-override" : source,
      fde: override?.fde || fdeSummary,
    });
  }

  // Ensure pinned flagship projects (including private or standalone repos) appear in the manifest
  const seenRepos = new Set(discoveredProjects.map((p) => p.repo));
  for (const pinned of pinnedList) {
    if (!seenRepos.has(pinned.repo)) {
      const existingCache = cache[pinned.repo];
      discoveredProjects.push({
        repo: pinned.repo,
        title: pinned.title,
        category: pinned.category || "featured",
        rank: pinned.rank ?? 10,
        repoUrl: "repoUrl" in pinned ? pinned.repoUrl : null,
        liveUrl: pinned.liveUrl ?? null,
        image: pinned.image ?? null,
        coldStartNote: pinned.coldStartNote ?? null,
        stack: pinned.stack || [],
        pushedAt: existingCache?.updatedAt || new Date().toISOString(),
        latestSha: existingCache?.sha || "curated-manifest",
        summarySource: "curated-override",
        fde: pinned.fde,
      });
    }
  }

  discoveredProjects.sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
  });

  const finalProjects = discoveredProjects.slice(0, MAX_PROJECTS);

  const payload = {
    generatedAt: new Date().toISOString(),
    owner: username,
    metrics: {
      ...metrics,
      durationMs: Date.now() - startedAt,
    },
    projects: finalProjects,
  };

  fs.writeFileSync(cachePath, `${JSON.stringify(cache, null, 2)}\n`, "utf8");
  fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");

  console.log(
    `[ingest] repos_scanned=${metrics.reposScanned} cache_hits=${metrics.cacheHits} groq_calls=${metrics.groqCalls} fallbacks=${metrics.fallbacks} exported=${finalProjects.length} duration_ms=${payload.metrics.durationMs}`
  );

  return { cache, payload };
}

const isCliEntry =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCliEntry) {
  ingestRepositories().catch((err) => {
    // Hard guard: never crash build unexpectedly unless filesystem is unwritable
    console.error(`[ingest] Fatal ingestion error: ${err.message}`);
    process.exit(1);
  });
}
