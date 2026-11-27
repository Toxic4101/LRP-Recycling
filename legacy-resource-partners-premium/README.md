# Legacy Resource Partners — Premium Static Website

This project is a plain HTML, CSS and JavaScript website. It has no runtime dependency on Node.js, npm, Vite, React or TypeScript.

## Run locally
Open `index.html` directly, or open this folder in Visual Studio Code and use the Live Server extension.

## Publish to GitHub Pages
Upload the contents of this folder to the root of a GitHub repository. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`. No build command is required.

## Folder structure
- `index.html` — complete page structure, metadata and structured data
- `css/style.css` — responsive visual system, layout, and DNA canvas presentation
- `js/script.js` — navigation, searchable materials, contact form handoff, and lightweight animated DNA canvas
- `images/` — original supplied photographic assets
- `robots.txt`, `sitemap.xml`, `google076aa8aded63b6fd.html` — SEO and search verification files

## Contact form behaviour
The supplied project contains no server-side form endpoint. The form validates required fields and opens the selected WhatsApp, telephone or email application with the request details prefilled. It does not claim to save data to a server.

## Files from the original Vite project to delete
Delete `src/`, `node_modules/`, `package.json`, package lock files (`package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`), `vite.config.ts`, `tsconfig.json`, `.npmrc`, and Vite/React/TypeScript-only configuration. `legacy_website.py`, `metadata.json`, and `vercel.json` are not required by this static GitHub Pages website. The `.vscode/` folder is optional editor configuration and can also be removed. Keep the Google verification HTML file, `robots.txt`, and `sitemap.xml`.

## External services
Google Fonts and the existing Cookiebot consent script are loaded remotely. The DNA animation is drawn locally using the browser Canvas API and has no external library or image dependency.


## Premium animated DNA background update

The site-wide DNA centerpiece is rendered with the native HTML Canvas API in `js/script.js`. It is centered in the viewport, scales for desktop/tablet/mobile, and includes animated gold and blue strands, connecting rungs, energy pulses, ambient glow, floating particles, and subtle pointer parallax. It does not require npm, Vite, React, TypeScript, or third-party animation libraries. The animation pauses when the tab is hidden and respects `prefers-reduced-motion`.

The visual styling and responsive transparency layers are in `css/style.css`. No additional image assets are required.


## Living DNA, spider emblem and bee motion
- The central DNA helix is drawn in real time by the Canvas animation in `js/script.js` and styled by `css/style.css`.
- A small geometric gold spider emblem is rendered inline in `index.html` at the top-left brand position. Its shape is adapted from the supplied project's `ChacoGoldenSpider.tsx` design reference, with the aggressive fangs/eye treatment softened for a premium corporate emblem.
- The bee is an inline SVG in `index.html`; its wingbeat and body shimmer are CSS animations, while JavaScript adds a slow organic orbit and pointer parallax around the DNA.
- No extra image, paid library, npm package, Vite, React or TypeScript is required. Open `index.html` directly or use VS Code Live Server.
- Reduced-motion settings disable the bee flight and decorative motion. The DNA canvas remains as a still composition.
