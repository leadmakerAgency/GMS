# GMS Blog CMS Setup Guide

This project uses **[Sveltia CMS](https://sveltiacms.app/)** + **[Eleventy](https://www.11ty.dev/)** to manage a blog section on the GMS static website.

**How it works:**
1. Blog posts are Markdown files in `content/blog/`.
2. **Eleventy** (SSG) reads those files + Nunjucks templates and builds the full site into `_site/`.
3. **Sveltia CMS** at `/admin` edits the Markdown files and commits them to GitHub.
4. **Netlify** runs `npm run build` on every push to `main`, rebuilding `_site/` and publishing it.

The existing static HTML pages (`index.html`, `services.html`, etc.) are **passthrough-copied unchanged** — Eleventy does not touch them.

---

## A. Edit locally (no GitHub needed)

Best for drafting posts on your machine.

1. Install dependencies (first time only):
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open **http://localhost:8080/admin/** in **Chrome or Edge** (not Firefox/Safari — the File System Access API is Chromium-only).
4. Click **"Work with Local Repository"** and select the `GMS` project folder. Grant read/write when prompted.
5. Add or edit posts and click **Save**. Files in `content/blog/` update instantly and Eleventy rebuilds the page live.
6. When done, commit and push with git — Netlify rebuilds and publishes.

---

## B. Edit in production with a GitHub token (PAT)

This is how you publish live edits directly from `/admin` on the deployed site.

### One-time: create a GitHub token

1. Go to **GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. **Resource owner:** `leadmakerAgency`.
3. **Repository access:** *Only select repositories* → `GMS`.
4. **Permissions → Repository permissions → Contents:** **Read and write**.
5. Set an expiration, generate, and **copy the token** (shown only once).

### Sign in each browser

1. Open `/admin` on your live domain.
2. Click **"Sign In Using Access Token"**.
3. Paste the token. It's stored in the browser's local storage.
4. Add/edit a post and click **Publish** → Sveltia commits `content/blog/*.md` to `main` → Netlify rebuilds → the post goes live.

---

## Blog post fields

| Field | Required | Notes |
|---|---|---|
| **Title** | Yes | Shown as the `<h1>` on the post and the card heading |
| **Date** | Yes | Publication date (YYYY-MM-DD). Posts are sorted newest-first. |
| **Excerpt** | Yes | 1–2 sentences for the listing card. |
| **Category** | No | General, Pensions, Wealth, Investing, Health Insurance, Life Insurance, Income Protection, Tax & Currency |
| **Location** | No | Filters by country. Defaults to "All". |
| **Author** | No | Defaults to "Paul Beale". |
| **Featured image** | No | Uploaded to `assets/blog/`. Shown as post hero + card thumbnail. |
| **Featured** | No | Checkbox to pin the post (currently used as a flag; sorting is by date). |
| **Body** | Yes | Full post content in Markdown. |

---

## URL structure

| Source | Output URL |
|---|---|
| `content/blog/my-post.md` | `/blog/my-post/` |
| `blog/index.njk` | `/blog/` |
| `index.html` (existing) | `/` |
| `faqs.html` (existing) | `/faqs.html` |

---

## Maintenance scripts

| Command | Purpose |
|---|---|
| `npm install` | Install Eleventy (first time / after clone). |
| `npm run dev` | Start local dev server at `http://localhost:8080`. |
| `npm run build` | Build the full site into `_site/`. |
| `npm run cms:config` | Regenerate `admin/config.yml` from `scripts/generate-cms-config.mjs`. |

---

## Setting up the GitHub repo (first time)

```bash
cd "path/to/GMS"
git init
git remote add origin https://github.com/leadmakerAgency/GMS.git
git add .
git commit -m "Add Eleventy + Sveltia CMS blog system"
git branch -M main
git push -u origin main
```

Then connect the repo in Netlify → **Site settings → Build & deploy → Repository**. Netlify will pick up `netlify.toml` automatically (build command `npm run build`, publish `_site`).

---

## Troubleshooting

| Issue | Fix |
|---|---|
| `/admin` won't publish in production | Sign in with a GitHub PAT (Contents: Read and write on `GMS` repo). |
| No "Work with Local Repository" button | Use Chrome or Edge — the File System Access API is not in Firefox/Safari. |
| Post not appearing | Check that `date` is set and the file is in `content/blog/`. |
| Image not showing | Upload via the CMS; it saves to `assets/blog/` and the path starts with `/assets/blog/`. |
| Build fails on Netlify | Check the Netlify deploy log; usually a YAML front matter error in a `.md` file. |
