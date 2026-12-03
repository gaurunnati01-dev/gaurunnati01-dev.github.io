# Portfolio Operations Manual (`RUNBOOK.md`)

**System:** `gaurunnati01-dev/gaurunnati01-dev.github.io`  
**Live URL:** `https://gaurunnati01-dev.github.io/`  
**CI Pipeline:** `.github/workflows/deploy-portfolio.yml`

---

## 1. How to Add or Feature a Project

There are two supported ways to add projects without touching UI code:

### Option A: Automatic Discovery (Zero-Config for New GitHub Repos)
1. Push your new public repository to `github.com/gaurunnati01-dev/<repo-name>` with a clear `README.md` (avoid heading-only or badge-only READMEs) and set the GitHub repository **Description** and **Homepage URL**.
2. Add the repository topic **`portfolio`** under GitHub Repo → *About* (gear icon) → *Topics*.
3. Wait for the weekly Monday `06:00 UTC` cron run, **or** trigger an immediate rebuild from **Actions → Ingest, Build, and Deploy Portfolio to GitHub Pages → Run workflow**.
4. `scripts/ingest-repos.mjs` will fetch the repo's commit SHA, summarize its README via Groq (or fall back to the GitHub description / first README sentence), update `data/cache.json`, and deploy automatically.

### Option B: Curated FDE Evidence Override (Recommended for Flagship / Private Repos)
1. Edit `data/overrides.json` and add or update an entry under `"pinned"` with explicit values for `tagline`, `problem`, `constraints`, `build`, `measure`, `limitations`, and `deploymentStatus` (`SHIPPED`, `ACTIVE`, or `BUILDING`).
2. Note: Keep total displayed projects between **3 and 5** (`MAX_PROJECTS = 5` in `scripts/ingest-repos.mjs`) to preserve the 2-minute hiring manager scan budget.
3. Commit and push to `main`:
   ```bash
   git add data/overrides.json
   git commit -m "feat(projects): add <project-name> FDE evidence"
   git push origin main
   ```

---

## 2. How to Rotate the Groq API Key (`GROQ_API_KEY`)

1. Generate a new free-tier API key at [console.groq.com/keys](https://console.groq.com/keys) (no credit card required).
2. Open GitHub Repository **`gaurunnati01-dev/gaurunnati01-dev.github.io`** → **Settings** → **Secrets and variables** → **Actions**.
3. Edit `GROQ_API_KEY`, paste the new `gsk_...` key, and save.
4. Revoke the old key inside the Groq Console immediately.
5. Verify rotation without wasting cache: trigger **Actions → Run workflow** with `force_refresh: true` (optional) and confirm the logs show `groq_calls > 0` (if repos are stale) and **Pre-deploy smoke gate & secret leak scan** reports zero `gsk_` hits in `./out`.

---

## 3. How to Roll Back a Bad Deploy

Because GitHub Pages overwrites the live artifact on every successful deploy, rollbacks are executed via Git:

### Fast Rollback (Revert Bad Commit)
1. Identify the last known-good commit SHA:
   ```bash
   git log --oneline -n 10
   ```
2. Revert the offending commit (do **not** force-push `main` so history remains auditable):
   ```bash
   git revert <bad-commit-sha> --no-edit
   git push origin main
   ```
3. If `data/cache.json` itself was corrupted by a bad run, restore it from the last good commit before pushing:
   ```bash
   git checkout <good-commit-sha> -- data/cache.json data/projects.json
   git commit -m "revert(data): restore known-good project cache"
   git push origin main
   ```
4. GitHub Actions automatically rebuilds `./out` and promotes the reverted static site to `https://gaurunnati01-dev.github.io/`.

---

## 4. Incident Playbook: When the Actions Workflow Fails

| Failure Symptom | Root Cause | Resolution |
| :--- | :--- | :--- |
| **`npm test` fails** | Regression in `scripts/ingest-repos.mjs` fallback or SHA cache logic. | Run `npm test` locally, fix the failing assertion, and push. Pages deploy is intentionally blocked before upload. |
| **Groq returns `429` / `401` / Timeout** | Free-tier RPM/TPD limit hit or expired `GROQ_API_KEY`. | **Build should NOT fail.** Verify `ingest` logged `Fallback applied` and exited `0`. If `401`, rotate `GROQ_API_KEY` (Section 2). Next run auto-retries entries marked `"source": "fallback"`. |
| **GitHub API returns `403` rate limit** | Rare `GITHUB_TOKEN` exhaustion or transient GitHub outage. | Wait 15–60 minutes and re-run failed jobs. `ingest-repos.mjs` degrades gracefully to existing `data/cache.json` + `data/overrides.json`. |
| **`Commit updated SHA cache` step fails to push** | Branch protection rules block `github-actions[bot]` direct pushes, or concurrent push raced. | Step has `continue-on-error: true` so deploy proceeds. To resolve permanently, allow Actions bot bypass or run `npm run ingest` locally and commit `data/cache.json`. |
| **Smoke gate fails (`gsk_` found in `./out`)** | A file or env var prefixed with `NEXT_PUBLIC_` leaked a secret into the client bundle. | **Never** name secrets `NEXT_PUBLIC_*`. Remove the offending variable from `next.config.mjs` / `src/`, rotate `GROQ_API_KEY` immediately, and redeploy. |
| **Pages deploy step (`actions/deploy-pages`) fails** | GitHub Pages not enabled or source not set to **GitHub Actions**. | Go to Repo **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. |

---

## 5. Legacy Migration & Redirect Plan (`gaurunnati01-dev/it-s-me`)

Once `https://gaurunnati01-dev.github.io/` is live and verified, decommission the legacy repository `gaurunnati01-dev/it-s-me` cleanly without breaking existing bookmarks or Vercel links: replace the contents of `gaurunnati01-dev/it-s-me` on `main` with a minimal single-file static `index.html` containing a `<meta http-equiv="refresh" content="0; url=https://gaurunnati01-dev.github.io/">` redirect, a `<link rel="canonical" href="https://gaurunnati01-dev.github.io/">` tag, and a visible fallback anchor link, delete the old Vite source/build folders (`src/`, `dist/`, `node_modules`) from the repository (their full history remains preserved in Git commits), allow Vercel/Pages to publish that single redirect page so old URLs forward transparently to the new root domain, and finally mark `gaurunnati01-dev/it-s-me` as **Archived (Read-Only)** in GitHub Repository Settings.

### Ready-to-Use Redirect `index.html` for `gaurunnati01-dev/it-s-me`
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="refresh" content="0; url=https://gaurunnati01-dev.github.io/" />
    <link rel="canonical" href="https://gaurunnati01-dev.github.io/" />
    <title>Redirecting to Unnati Gaur Portfolio...</title>
    <script>
      window.location.replace("https://gaurunnati01-dev.github.io/");
    </script>
  </head>
  <body style="font-family: system-ui, sans-serif; background: #090b10; color: #f3f4f6; padding: 2rem;">
    <p>
      This portfolio has moved to
      <a href="https://gaurunnati01-dev.github.io/" style="color: #38bdf8;">https://gaurunnati01-dev.github.io/</a>.
    </p>
  </body>
</html>
```
