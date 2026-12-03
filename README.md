# `gaurunnati01-dev.github.io` — Self-Updating FDE Portfolio

Next.js static export (`output: 'export'`) hosted on GitHub Pages at **[https://gaurunnati01-dev.github.io/](https://gaurunnati01-dev.github.io/)**.

> **Note:** This is the application repository README. The special GitHub Profile README (`gaurunnati01-dev/gaurunnati01-dev`) is maintained separately in [`../gaurunnati01-dev/README.md`](../gaurunnati01-dev/README.md).

## Architecture & Docs
- **Product Requirements & Architecture:** [`docs/PRD_Portfolio_System.md`](./docs/PRD_Portfolio_System.md)
- **Operations Manual & Incident Response:** [`RUNBOOK.md`](./RUNBOOK.md)
- **CI/CD Workflow:** [`.github/workflows/deploy-portfolio.yml`](./.github/workflows/deploy-portfolio.yml)
- **Ingestion & Cache Engine:** [`scripts/ingest-repos.mjs`](./scripts/ingest-repos.mjs)

## Local Verification
```bash
npm ci
npm test          # Verify SHA cache & Groq fallback resilience
npm run ingest    # Sync data/projects.json & data/cache.json (safe without GROQ_API_KEY)
npm run build     # Export static bundle to ./out
```
