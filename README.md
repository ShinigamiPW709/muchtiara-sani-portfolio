# Muchtiara Sani — Personal Portfolio Website

A static, high-contrast editorial portfolio website designed for **Muchtiara Sani**, Information Science undergraduate at Universitas Pembangunan Nasional "Veteran" Jakarta.

Built with an editorial aesthetic (deep maroon, true black, crisp white), self-hosted typography, bilingual English/Indonesian content toggling, smooth scrolling, and static GitHub Pages deployment.

---

## 1. Tech Stack

- **Vite + Vanilla TypeScript** (Zero frontend frameworks, zero SSR, pure static output)
- **Design Tokens & Plain CSS** (No Tailwind, no external UI kits)
- **Self-hosted Fonts** via `@fontsource`:
  - `Big Shoulders Display` (Outlined display typography)
  - `Bodoni Moda` (Editorial serif titles)
  - `Newsreader` (Refined reading serif)
- **GSAP + ScrollTrigger** (Subtle parallax & single load entrance sequence)
- **Lenis** (Editorial smooth scroll, automatically disabled under `prefers-reduced-motion`)
- **Bilingual i18n Engine** (EN / ID toggle with 150ms crossfade and parity validation)

---

## 2. Local Development

Run the following commands in PowerShell or your terminal:

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build production static bundle
npm run build

# 4. Preview built production bundle locally
npm run preview
```

---

## 3. Deployment to GitHub Pages

### Primary Method: Automated Deployment via GitHub Actions (Recommended)

This project contains `.github/workflows/deploy.yml` configured to build and deploy to GitHub Pages automatically on push to the `main` branch.

To publish for the first time:

```bash
# Initialize git repository
git init

# Stage all files
git add .

# Create initial commit
git commit -m "Initial portfolio"

# Set default branch to main
git branch -M main

# Link to your remote GitHub repository
git remote add origin <repo-url>

# Push to GitHub
git push -u origin main
```

**Important GitHub Repository Configuration:**
1. Open your repository on GitHub.
2. Navigate to **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. The workflow will trigger automatically and deploy `dist/` to your live GitHub Pages URL.

---

### Fallback Method: Manual Branch Deployment (`gh-pages`)

If you prefer deploying the pre-built `dist/` directory to a dedicated `gh-pages` branch:

```bash
# Build the production bundle
npm run build

# Deploy dist folder to gh-pages branch
npx gh-pages -d dist
```

Under **Settings** > **Pages**, choose **Deploy from a branch** and select `gh-pages` / `/ (root)`.

---

## 4. Replacing Placeholders & Assets

All image assets are mapped cleanly through `src/data/assets.ts`. Swapping any photo or project diagram requires **no code edits**:

1. Consult `docs/IMAGE_GUIDE.md` for exact dimensions and recommended formats (WebP, under 250 KB).
2. Save your file with the identical filename into `public/images/`:
   - `hero-cutout.png` (Transparent portrait silhouette)
   - `hero-bg.jpg` (Motion-blur black-and-white transit backdrop)
   - `about-portrait.jpg` (Editorial portrait print)
   - `project-*-cover.jpg` & `project-*-detail.jpg` (Case study mockups)
   - `org-*.jpg` (Timeline documentary photos)
   - `cert-excel.jpg` & `cert-uiux.jpg` (Certificate credentials)
   - `og-image.jpg` (Social preview banner)
3. Re-run `npm run build` to update the production bundle.

---

## 5. Contact & Social Links Configuration

Social links and direct email destinations are maintained in `src/data/links.ts`:
- Email: `muchtiarasani@gmail.com`
- Instagram: `https://instagram.com/username_dummy`

---

## 6. Privacy & Anti-Slop Compliance

In strict compliance with project privacy guidelines:
- **Zero personal identifiers:** No student ID (NIM), KTM, BPJS, NIK, birth date, phone number, or street address are included in the repository.
- Location is standardized strictly as: `"West Jakarta, Indonesia"`.
- Typography and styling avoid generic AI card grids, floating blobs, stat counters, and unnecessary animations.
