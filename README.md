# XE — Scrolltide-inspired cinematic 3D website

A complete responsive, scroll-led 3D website starter for GitHub Pages.

## Features
- Three.js real-time metallic torus-knot sculpture, orbit rings, shards, lighting and star particles
- GSAP + ScrollTrigger scene changes tied to page sections
- Scroll-scrubbed 3D object rotation
- Pointer-reactive camera and custom cursor on desktop
- Responsive mobile navigation and reduced-motion support
- Black / white / silver art direction

## Project files
- `index.html` — page structure and content
- `styles.css` — responsive layout, typography and visual styling
- `main.js` — Three.js scene and GSAP animation logic
- `.nojekyll` — tells GitHub Pages not to run Jekyll processing

## Run locally
Because `main.js` uses JavaScript modules, run through a local web server rather than opening the file directly.

### Option A: VS Code
Install the Live Server extension, then right-click `index.html` → **Open with Live Server**.

### Option B: Python
From this folder run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `xe-cinematic`.
2. Upload all files in this folder to the repository root (not the ZIP itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages URL to appear.

Your URL will look like:
`https://YOUR-USERNAME.github.io/xe-cinematic/`

## Important before publishing
- Replace `hello@xe.dev` in `index.html` with your real public contact email.
- Replace the sample project names/descriptions with live links when ready.
- Three.js and GSAP are loaded from jsDelivr CDN; visitors need an internet connection for the 3D scene and scroll animations.
- GitHub Pages hosts the static frontend. If you later add accounts, orders or private data, use a backend such as Supabase or a separate API.
- For a custom domain, configure it under **Settings → Pages → Custom domain** and add the DNS records GitHub provides.

## Performance notes
The scene automatically lowers antialiasing and pixel ratio on narrow screens and uses fewer particles on mobile. Keep 3D model textures compressed and avoid adding large unoptimized assets.
