# Self-Updating FDE Portfolio Engine (`gaurunnati01-dev.github.io`)

[![Deploy Portfolio to GitHub Pages](https://github.com/gaurunnati01-dev/gaurunnati01-dev.github.io/actions/workflows/deploy-portfolio.yml/badge.svg)](https://github.com/gaurunnati01-dev/gaurunnati01-dev.github.io/actions/workflows/deploy-portfolio.yml)

**Live Site:** [gaurunnati01-dev.github.io](https://gaurunnati01-dev.github.io/)

## Overview
* **Problem:** Static developer portfolios go stale unless repository ingestion and project summarization run automatically in CI without leaking API keys or breaking on rate limits.
* **Built:** Next.js static export (`output: 'export'`), GitHub Actions (`deploy-portfolio.yml`), GitHub REST API ingestion with commit-SHA caching (`data/cache.json`), Groq Llama 3.3 summarization with hard description/README fallbacks, and live project screenshots.
* **Outcome:** `5/5` unit & fallback resilience tests passing (`node --test`), `103 kB` First Load JS, `0` TypeScript errors, automated CI deployment to GitHub Pages.

## Architecture
1. **Ingestion (`scripts/ingest.mjs`):** Fetches public repositories via GitHub REST API, checks commit SHAs against `data/cache.json`, and only re-summarizes changed repos.
2. **Summarization:** Uses Groq Llama 3.3 (`GROQ_API_KEY` in GitHub Actions Secrets) with deterministic fallback to repository descriptions and README excerpts.
3. **Static Export:** Builds with `next build` (`output: 'export'`) into `out/` and deploys via `actions/deploy-pages`.

## Local Development
```bash
npm install
npm test
npm run build
```
