# `gaurunnati01-dev.github.io` — Self-Updating FDE Portfolio

Next.js static export (`output: 'export'`) hosted on GitHub Pages at **[https://gaurunnati01-dev.github.io/](https://gaurunnati01-dev.github.io/)**.  
This portfolio showcases verified fullstack and AI projects with **live deployment screenshots** (`public/images/projects/`), 6-part FDE evidence cards (`Problem → Constraints → Build → Measure → What It Does Badly → Deployment Status`), and CI-automated GitHub repository ingestion.

> **Note:** This is the application repository README. The special GitHub Profile README lives separately in [`gaurunnati01-dev/gaurunnati01-dev`](https://github.com/gaurunnati01-dev/gaurunnati01-dev).

## Live Project Screenshots Included
- **Aura — Mood-Based Music Player:** [`aura-sync-music-player.png`](./public/images/projects/aura-sync-music-player.png) (`https://aura-sync-music-player.onrender.com/`)
- **REJOUICE® — Interaction & Motion Clone:** [`rejouice-clone.png`](./public/images/projects/rejouice-clone.png) (`https://rejouice-six.vercel.app`)
- **my-3d-portfolio:** [`my-3d-portfolio.jpg`](./public/images/projects/my-3d-portfolio.jpg) (`https://my-3d-portfolio-blond.vercel.app`)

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
