# Software Engineer Portfolio (GitHub Pages Edition)

A lightweight, job-application-ready version of the **Clear Yet Modern** editorial lookbook portfolio — built with zero frameworks, zero external trackers, and relative asset paths so it works cleanly on any GitHub Pages URL (`https://<username>.github.io/` or `https://<username>.github.io/<repo>/`).

## What's Inside

- **3×3 Editorial Lookbook Hero** tailored for hiring managers (availability pill, flagship spotlights, core stack pillars, and direct contact)
- **12 Curated Flagship Case Studies** with filter pills, live search (`/`), grid/list toggle, and `<dialog>` modals (Role, Highlights, Stack, Live Demo + GitHub Source links)
- **Full 76+ Tools Archive Callout** linking cleanly to `https://cardnalrg.com/` so this repository stays small (~1.2 MB)
- **Work Experience & Education Timeline** + Technical Capabilities rail
- **Print / Save PDF CV** support via `@media print` (or drop in your own `assets/resume.pdf`)

## Quick Setup (3 Steps)

### 1. Double-Check Links in `data.js`
Your CV details are pre-populated in [`data.js`](data.js). Before pushing, quickly verify two optional fields:
- `profile.linkedin` & `profile.twitter`: Confirm your exact LinkedIn profile URL and preferred X/Twitter handle.
- `profile.resumeUrl`: Optionally drop your PDF CV at `assets/cv.pdf` and set `resumeUrl: 'assets/cv.pdf'` (otherwise the Resume buttons open a clean Print/Save-as-PDF CV view).

### 2. Preview Locally
Run any static file server inside this folder:
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

### 3. Deploy to GitHub Pages
Copy this folder to its own GitHub repository (e.g., `obisopulu.github.io` or `portfolio`):
```bash
git init -b main
git add .
git commit -m "Initial job application portfolio"
git remote add origin https://github.com/obisopulu/obisopulu.github.io.git
git push -u origin main
```
Then in your GitHub repo go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**. The included `.github/workflows/pages.yml` will publish your site automatically on every push to `main`.
