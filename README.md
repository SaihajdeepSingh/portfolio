# Saihajdeep Singh — Portfolio

A static, no-build-step portfolio site (plain HTML/CSS/JS). No framework, no dependencies — deploys to Vercel as-is.

## Structure
```
index.html
css/styles.css
js/script.js
assets/Saihajdeep-Singh-Resume.pdf   ← swap this out whenever your resume updates
```

## Deploy to Vercel

**Option A — Vercel dashboard (easiest)**
1. Unzip this folder.
2. Go to vercel.com → **Add New… → Project**.
3. Choose **"Deploy without Git"** / drag-and-drop the unzipped folder onto the upload area.
4. Framework preset: **Other** (it's static, no build command needed).
5. Deploy.

**Option B — Vercel CLI**
```bash
npm i -g vercel
cd portfolio
vercel        # first deploy, follow the prompts
vercel --prod # promote to production
```

**Option C — GitHub + Vercel**
1. Push this folder to a new GitHub repo.
2. In Vercel: **Add New… → Project → Import Git Repository**.
3. Leave build settings blank (static site) → Deploy.
   Every push to `main` will auto-deploy.

## Editing content later
- Copy/text lives directly in `index.html` (projects, skills, bio, links).
- Colors, type, spacing are all CSS custom properties at the top of `css/styles.css` under `:root` — change a value there and it updates everywhere.
- To add a project, duplicate one `<article class="service">…</article>` block in the Projects section.
- Swap `assets/Saihajdeep-Singh-Resume.pdf` for an updated resume — the filename in `index.html`'s download link must match.

## Notes
- Fonts (IBM Plex Mono + Inter) load from Google Fonts via CDN — no local font files.
- Fully responsive, dark-mode-only by design, respects `prefers-reduced-motion`.
- No backend, no build tooling, no environment variables required.
