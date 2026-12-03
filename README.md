# `gaurunnati01-dev.github.io` — Self-Updating FDE Portfolio

Next.js static export (`output: 'export'`) hosted on GitHub Pages at **[https://gaurunnati01-dev.github.io/](https://gaurunnati01-dev.github.io/)**.  
This portfolio showcases verified fullstack and AI projects with **live deployment screenshots** (`public/images/projects/`), 6-part FDE evidence cards (`Problem → Constraints → Build → Measure → What It Does Badly → Deployment Status`), and CI-automated GitHub repository ingestion.

> **Note:** This is the application repository README. The special GitHub Profile README lives separately in [`gaurunnati01-dev/gaurunnati01-dev`](https://github.com/gaurunnati01-dev/gaurunnati01-dev).

---

## Featured Projects & Live Screenshots

### 1. Aura — Mood-Based Music Player · `SHIPPED`
* **Live App:** [`aura-sync-music-player.onrender.com`](https://aura-sync-music-player.onrender.com/) · *(source private)*

![Aura — Mood-Based Music Player](./public/images/projects/aura-sync-music-player.png)

### 2. REJOUICE® — Interaction & Motion Clone · `SHIPPED`
* **Live App:** [`rejouice-six.vercel.app`](https://rejouice-six.vercel.app) · **Repo:** [`gaurunnati01-dev/UI-clone-of-rejouice-`](https://github.com/gaurunnati01-dev/UI-clone-of-rejouice-)

![REJOUICE Interaction & Motion Clone](./public/images/projects/rejouice-clone.png)

### 3. Interactive 3D Developer Portfolio (`my-3d-portfolio`) · `SHIPPED`
* **Live App:** [`my-3d-portfolio-blond.vercel.app`](https://my-3d-portfolio-blond.vercel.app) · **Repo:** [`gaurunnati01-dev/my-3d-portfolio`](https://github.com/gaurunnati01-dev/my-3d-portfolio)

![Interactive 3D Developer Portfolio](./public/images/projects/my-3d-portfolio.jpg)

### 4. Locomotive Scroll & Parallax Experience · `ACTIVE`
* **Repo:** [`gaurunnati01-dev/locomotive-scroll-website`](https://github.com/gaurunnati01-dev/locomotive-scroll-website)

![Locomotive Scroll & Parallax Experience](./public/images/projects/locomotive-effect.png)

### 5. Demo Portfolio & Responsive Web Showcase · `ACTIVE`
* **Repo:** [`gaurunnati01-dev/demo-portfolio`](https://github.com/gaurunnati01-dev/demo-portfolio)

![Demo Portfolio & Responsive Web Showcase](./public/images/projects/demo-portfolio.png)

### 6. Additional Works *(from `it-s-me` Archive / Private Repos)*
| Project | Stack | Status | Preview |
| :--- | :--- | :--- | :--- |
| **K72 Agency UI Clone** | React, Tailwind CSS, HTML5 | `ACTIVE` | ![K72 Clone](./public/images/projects/k72-clone.png) |
| **GTA-5 Gaming Landing Page** | React, Vite, Tailwind CSS | `ACTIVE` | ![GTA-5 Clone](./public/images/projects/gta5-clone.png) |
| [**Pravāha — Team & Task Management System**](https://github.com/gaurunnati01-dev/management-system-in-small-group) | React, Vite, Tailwind CSS, Node.js, Express | `ACTIVE` | ![Task Management](./public/images/projects/task-management.png) |
| **UPI Sentinel Core — Fraud Detection** | Python, Flask, TensorFlow, Scikit-Learn | `BUILDING` | ![UPI Fraud Detection](./public/images/projects/upi-fraud-detection.png) |

---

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
