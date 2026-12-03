# PRD: Self-Updating Evidence-First Portfolio System

**Document Status:** Approved (Modified Path B — Next.js Static Export + CI Build-Time Ingestion)  
**Owner:** Unnati Gaur (`gaurunnati01-dev`)  
**Target Roles:** Fullstack Developer · AI Engineer · Forward Deployed Engineer (FDE)  
**Target Live URL:** `https://gaurunnati01-dev.github.io/`

---

## 0. Three-Repository Strategy & Separation of Concerns

This system cleanly separates three distinct GitHub repositories so build artifacts, profile branding, and legacy redirects never collide:

| Repository | Role | Hosting / Runtime | Lifecycle State |
| :--- | :--- | :--- | :--- |
| **`gaurunnati01-dev/gaurunnati01-dev.github.io`** | Primary portfolio application (Next.js static export + GitHub Actions CI + `data/cache.json` + `data/overrides.json` + `RUNBOOK.md`) | GitHub Pages (root URL: `https://gaurunnati01-dev.github.io/`) | **ACTIVE — Primary Target** |
| **`gaurunnati01-dev/gaurunnati01-dev`** | Special GitHub Profile repository containing **only** `README.md` rendered on `github.com/gaurunnati01-dev`. Separate deliverable; never merged with Pages build files. | GitHub Profile Renderer | **ACTIVE — Profile Front Door** |
| **`gaurunnati01-dev/it-s-me`** | Legacy Vite + React Three.js portfolio (previously on Vercel). Deprecated cleanly by leaving a single static meta-refresh `index.html` pointing to `https://gaurunnati01-dev.github.io/` and archiving the repository. | GitHub (Archived) | **DEPRECATED / REDIRECT** |

---

## 1. User Stories (Product Manager Perspective)

1. **Hiring Manager (2-Minute Scan):**  
   *As a hiring manager scanning candidates for Fullstack, AI, and FDE roles, I want to land on a single fast-loading page that immediately presents 3–5 concrete projects with Problem, Constraints, Build, Measurement, Limitations, and Deployment status—so I can verify real engineering judgment in under 2 minutes.*
2. **Candidate (Zero-Friction Maintenance):**  
   *As Unnati Gaur, I want to push a new project repository to GitHub (tagged with the `portfolio` topic) and have the weekly or push-triggered CI pipeline automatically ingest its metadata, generate an evidence-structured summary, cache it by commit SHA, and deploy to `https://gaurunnati01-dev.github.io/` without manually editing HTML or JSX.*
3. **FDE Interviewer (Operational Rigor):**  
   *As an FDE interviewer, I want to inspect explicit trade-offs ("What it does badly"), measurement criteria ("How I measured it"), live deployment links, a resilient GitHub Actions workflow with hard AI fallbacks, and an operational `RUNBOOK.md`—proving the candidate thinks beyond localhost demos.*
4. **Security & Reliability Reviewer:**  
   *As an architecture reviewer, I want zero API keys or secrets bundled into client-side JavaScript, zero reliance on paid hosting or external databases, and a deterministic static build that never breaks if the AI provider rate-limits or goes offline.*

---

## 2. System Architecture & Free-Tier Boundaries

```text
+-------------------------------------------------------------------------+
|                           TRIGGERS (GitHub)                             |
|  1. Push to `main` (gaurunnati01-dev.github.io)                         |
|  2. Weekly Cron (`0 6 * * 1` - Mondays 06:00 UTC)                       |
|  3. Manual `workflow_dispatch` (optional `force_refresh: true`)         |
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|              GITHUB ACTIONS RUNNER (ubuntu-latest, Free Tier)           |
|  [Boundary: Unlimited free minutes on public repos]                     |
|                                                                         |
|  Step 1: Checkout repo (`actions/checkout@v4`)                          |
|          Load `data/cache.json` + `data/overrides.json` (Git-as-DB)     |
|                                                                         |
|  Step 2: Fetch Repo Metadata (`scripts/ingest-repos.mjs`)               |
|          -> GitHub REST API (`GITHUB_TOKEN`)                            |
|             [Boundary: 1,000 req/hr per repo; zero unauth 60/hr limit]  |
|          -> Fetch `/users/gaurunnati01-dev/repos`, latest commit SHA,   |
|             and raw `README.md`                                         |
|                                                                         |
|  Step 3: Commit-SHA Freshness Check                                     |
|          +-----------------------------------------------------------+  |
|          | Is `cache[repo].sha === latest_sha`                       |  |
|          | AND `cache[repo].source === "groq"`                       |  |
|          | AND `FORCE_REFRESH !== "true"`?                           |  |
|          +-------------+-----------------------------+---------------+  |
|                        | YES (Cache HIT)             | NO (Stale/New)   |
|                        v                             v                  |
|               Reuse cached entry            Call Groq API               |
|               (0 AI tokens used)            (`llama-3.3-70b-versatile`) |
|                                             [Boundary: Free Tier,       |
|                                              no card, ~30 RPM,          |
|                                              ~6K-12K TPM, 100K TPD;     |
|                                              input capped 2,500 chars]  |
|                                                      |                  |
|                                            +---------+---------+        |
|                                            | Valid JSON & 200? |        |
|                                            +----+---------+----+        |
|                                              YES|         |NO (429/Err) |
|                                                 v         v             |
|                                         Save `groq`   HARD FALLBACK:    |
|                                         summary      1. GitHub `desc`   |
|                                                      2. 1st README sent.|
|                                                      3. Static default  |
|                                                         (Never fails CI)|
|                                                                         |
|  Step 4: Merge `data/overrides.json` + Write `data/cache.json`          |
|          & `data/projects.json`                                         |
|          -> If `data/cache.json` changed, commit back with `[skip ci]`  |
|                                                                         |
|  Step 5: Static Export Build (`next build` -> `./out`)                  |
|          [Zero runtime Node server; zero client-side secrets]           |
|                                                                         |
|  Step 6: Pre-Deploy Smoke Gate                                          |
|          -> Assert `out/index.html` exists                              |
|          -> Assert `data/projects.json` has valid FDE 6-field schema    |
|          -> Grep `out/` for `gsk_` secret pattern (must return 0 hits)  |
+------------------------------------+------------------------------------+
                                     |
                                     v
+-------------------------------------------------------------------------+
|               GITHUB PAGES (`actions/deploy-pages@v4`)                  |
|  [Boundary: 1 GB site cap, 100 GB/mo bandwidth, 10 deploys/hr soft cap] |
|  Live Root URL: https://gaurunnati01-dev.github.io/                     |
+-------------------------------------------------------------------------+
```

### Commit-SHA Cache Contract (`data/cache.json`)
`data/cache.json` acts as the persistent Git-committed cache between builds:
* **Keying:** Keyed by repository full name (e.g., `"gaurunnati01-dev/aura-sync-music-player"` or `"gaurunnati01-dev/my-3d-portfolio"`).
* **Schema per Entry:**
  ```json
  {
    "sha": "4f5a202...",
    "updatedAt": "2026-12-03T09:11:00.000Z",
    "source": "groq",
    "model": "llama-3.3-70b-versatile",
    "fde": {
      "tagline": "...",
      "problem": "...",
      "constraints": "...",
      "build": "...",
      "measure": "...",
      "limitations": "...",
      "deploymentStatus": "SHIPPED"
    }
  }
  ```
* **Freshness & Self-Healing Rule:**
  1. On every run, `scripts/ingest-repos.mjs` loads `data/cache.json`, queries the repo's latest default-branch commit SHA, and compares `entry.sha === latestSha`.
  2. If the SHA matches **and** `entry.source === "groq"`, Groq is skipped completely (zero tokens burned).
  3. If the SHA changed, the entry is missing, `FORCE_REFRESH === "true"`, **or** the previous run recorded `"source": "fallback"` (allowing transient Groq 429 outages to self-heal on the next run), the script calls Groq.
  4. Updated `data/cache.json` and compiled `data/projects.json` are written to disk immediately for `next build`. When running in CI on non-PR builds, any diff in `data/cache.json` is committed back to `main` with `[skip ci]` so subsequent builds reuse the warm cache.

---

## 3. GitHub Actions Workflow Design (`.github/workflows/deploy-portfolio.yml`)

* **Triggers:**
  * `push` to `branches: [main]`
  * `schedule`: weekly cron (`0 6 * * 1`, Mondays at 06:00 UTC) to catch new repos pushed outside the portfolio repo
  * `workflow_dispatch`: manual trigger with `force_refresh` boolean input
* **Permissions:** `contents: write` (to commit `data/cache.json` back safely), `pages: write`, `id-token: write`.
* **Concurrency:** `group: pages`, `cancel-in-progress: false` (protects live deploys from mid-flight cancellation).
* **Execution Pipeline:**
  1. `actions/checkout@v4` (with `GITHUB_TOKEN`)
  2. `actions/setup-node@v4` (Node 20 with npm cache)
  3. `npm ci`
  4. `node scripts/ingest-repos.mjs` (uses `GITHUB_TOKEN` + `GROQ_API_KEY` from Actions Secrets; runs deterministic fallback if Groq fails)
  5. Commit updated `data/cache.json` to `main` with `[skip ci]` if changed (guarded cleanly so PRs or empty diffs never fail)
  6. `npm run build` (`next build` with `output: 'export'` producing `./out`)
  7. Smoke Verification Gate (`out/index.html` exists, `data/projects.json` valid, zero `gsk_` leaks in `./out`)
  8. `actions/configure-pages@v5` -> `actions/upload-pages-artifact@v3` -> `actions/deploy-pages@v4`
* **Hard AI Failure Handling:**
  * Missing `GROQ_API_KEY`, network timeout (15s cap), HTTP `401`/`429`/`5xx`, or invalid JSON response from Groq **never fails the workflow**.
  * Fallback cascade for missing/stale AI output:
    1. Existing cached summary in `data/cache.json` for that repo (if present)
    2. GitHub repository `description` field
    3. First non-heading, non-badge prose sentence extracted from `README.md`
    4. Deterministic static placeholder (`"Source published on GitHub; detailed write-up pending."`)

---

## 4. GitHub Profile README Spec (`gaurunnati01-dev/gaurunnati01-dev/README.md`)

A separate deliverable strictly for the special profile repository `gaurunnati01-dev/gaurunnati01-dev`.

* **Ordered Sections:**
  1. **One-line positioning statement:** Role positioning covering Fullstack Developer · AI Engineer · Forward Deployed Engineer + evidence-first hook.
  2. **What I've built:** 3–5 concise project entries with verified outcomes/metrics and status states (`SHIPPED`, `ACTIVE`, `BUILDING`).
  3. **How I operate:** The 8-step FDE loop (`Discover → Define → Design → Build → Deploy → Observe → Adopt → Learn`) mapped to concrete engineering practices.
  4. **Current focus (Updated Quarterly):** Active engineering/AI reliability focus areas for the current quarter.
  5. **Contact / Portfolio Link:** Direct link to `https://gaurunnati01-dev.github.io/`, `gaurunnati01@gmail.com`, and LinkedIn.
* **Strict Visual Hygiene Rules:**
  * Zero skill bars, zero percentage ratings (`React 90%`), zero shields.io badge spam.
  * Meaningful operational status labels only (`SHIPPED`, `ACTIVE`, `BUILDING`).

---

## 5. FDE Evidence Requirements (Non-Negotiable Card Schema)

Every project card rendered on the portfolio **must** present all 6 evidence sections explicitly:

1. **Problem:** Concrete user, operational, or technical bottleneck solved.
2. **Constraints:** Budget (zero-cost/free-tier), latency, privacy, browser, or API boundaries.
3. **What I Built (Build):** System design, core components, and stack choices.
4. **How I Measured It (Measure):** Observed latencies, accuracy, build metrics, or honest `"Not yet instrumented"` disclosure if unmeasured—never fabricated numbers.
5. **What It Does Badly (Limitations):** Candid known failure modes, scaling limits, or UX compromises.
6. **Deployment Status:** Explicit status tag (`SHIPPED`, `ACTIVE`, `BUILDING`) + live URL and/or repository link.

**Anti-Hallucination Policy:** Groq is explicitly instructed never to invent benchmark numbers not present in a repo's README. Curated flagship projects (including *Aura — Mood-Based Music Player*, *UPI Fraud Detection System*, *Role-Based Task Management System*, and this *Self-Updating Portfolio Engine*) use `data/overrides.json` to preserve human-verified metrics and honest limitations alongside auto-discovered GitHub repositories.

---

## 6. Product Manager Scope Cuts ("NOT Building in v1")

Every feature outside core hiring signal is cut ruthlessly:

| Cut Feature | Reason for Exclusion in v1 |
| :--- | :--- |
| **Multi-page routes (`/projects/[slug]`, `/about`, `/uses`)** | Single-page layout keeps total scan time under 2 minutes. Adding route transitions splits hiring manager attention and adds unnecessary static export routing complexity. |
| **Blog / MDX publishing engine** | Unmaintained or infrequent blog posts create negative signal. Evidence-rich project cards carry 10x higher signal per minute read. |
| **Contact form backend (EmailJS / Serverless API)** | Eliminates third-party API failure modes, spam vectors, and client-side service keys. Direct `mailto:gaurunnati01@gmail.com` + LinkedIn links are 100% reliable on static hosting. |
| **Dark-mode toggle (`localStorage` theme state)** | One intentional high-contrast dark engineering theme eliminates FOUC/hydration flicker in Next.js static exports and adds zero hiring signal. |
| **Heavy 3D WebGL scenes / Three.js / particle confetti** | Large 1.4 MB+ JS bundles degrade First Contentful Paint on mobile/corporate networks and distract from reading project outcomes. Text-first static HTML/CSS ships in < 150 KB JS. |
| **External Database / Headless CMS** | Git (`data/cache.json` + `data/overrides.json`) provides version-controlled persistence, zero free-tier sleep/expiry risks, and zero vendor lock-in. |
| **Google Fonts network fetch during build (`next/font/google`)** | Removes external build-time font network dependency so `next build` succeeds deterministically even in air-gapped or restricted CI environments. |

---

## 7. Verification & Acceptance Criteria

* [ ] `node scripts/ingest-repos.mjs` passes unit/fallback tests (`scripts/ingest-repos.test.mjs`) with zero errors.
* [ ] `npm run build` produces a complete static export in `./out` with `output: 'export'` and zero client-side secrets.
* [ ] Every rendered project card displays all 6 FDE sections: **Problem**, **Constraints**, **Build**, **Measure**, **Limitations**, **Deployment Status**.
* [ ] Breaking or removing `GROQ_API_KEY` still results in exit code `0` and a valid rendered portfolio.
* [ ] `RUNBOOK.md` covers adding projects, rotating `GROQ_API_KEY`, rolling back bad deploys, handling CI failures, and migrating/redirecting `gaurunnati01-dev/it-s-me`.
