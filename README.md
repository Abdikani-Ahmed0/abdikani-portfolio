# Abdikani Ahmed — Portfolio 👨‍💻

>[Live demo (placeholder)](https://abdikani-portfolio.vercel.app) 🔗

---

![Vite](https://img.shields.io/badge/Vite-⚡️-blue)
![React](https://img.shields.io/badge/React-17.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Description

Professional personal portfolio built with React and Vite. Shows projects, skills, and contact information with a lightweight, accessible design. The site is optimized for performance and accessibility and uses modern front-end tooling.

## Tech Stack 🛠

- React
- Vite
- JavaScript (ES2020+)
- CSS modules / component CSS
- Framer Motion (animations)
 # Abdikani Ahmed Abdi — Portfolio Website

 [Live demo](https://abdikani-portfolio.vercel.app) 🔗

 ---

 ![Vite](https://img.shields.io/badge/Vite-⚡️-blue)
 ![React](https://img.shields.io/badge/React-19-blue)
 ![License](https://img.shields.io/badge/license-MIT-green)

 ## Description

 Modern, responsive, and accessible personal portfolio built with **React + Vite**. It showcases projects, skills, and contact information with a focus on performance and accessibility.

 ## Tech Stack 🛠

 - React (v19)
 - Vite
 - React Router
 - Lucide Icons
 - CSS component files

 ## Features ✨

 - Fast, mobile-first responsive layout
 - Accessible markup and keyboard-friendly navigation
 - Projects gallery with modals and preview cards
 # Abdikani Ahmed Abdi — Portfolio Website

 [Live demo](https://abdikani-portfolio.vercel.app) 🔗

 ---

 ![Vite](https://img.shields.io/badge/Vite-⚡️-blue)
 ![React](https://img.shields.io/badge/React-19-blue)
 ![License](https://img.shields.io/badge/license-MIT-green)

 ## Description

 Modern, responsive, and accessible personal portfolio built with **React + Vite**. It showcases projects, skills, and contact information with a focus on performance and accessibility.

 ## Tech Stack 🛠

 - React (v19)
 - Vite
 - React Router
 - Lucide Icons
 - Component CSS files

 ## Features ✨

 - Fast, mobile-first responsive layout
 - Accessible markup and keyboard-friendly navigation
 - Projects gallery with modals and preview cards
 - Contact form (Formspree)
 - Theme toggle (light / dark)
 - Social previews via Open Graph / Twitter meta

 ## Pages

 - Home
 - About
 - Projects
 - Skills
 - Contact

 ## Screenshots

 See `public/images/` for screenshots used in this README.

 ## Quickstart — Clone & Run Locally

 1. Clone the repo

 ```bash
 git clone https://github.com/your-username/abdikani-portfolio.git
 cd abdikani-portfolio
 ```

 2. Install dependencies

 ```bash
 npm install
 ```

 3. Development

 ```bash
 npm run dev
 # open the dev URL shown by Vite (usually http://localhost:5173)
 ```

 4. Production build + preview

 ```bash
 npm run build
 npm run preview
 # or serve the ./dist folder with a static server
 ```

 ## Deployment (Vercel — recommended)

 This project is configured to deploy easily to Vercel.

 1. Go to: https://vercel.com
 2. Click **New Project** → Import Git Repository (connect GitHub if required)
 3. Select this repository
 4. Set build command: `npm run build` and output directory: `dist` (usually auto-detected)
 5. Deploy — Vercel will provide a `*.vercel.app` URL (this README uses `https://abdikani-portfolio.vercel.app`)

 Vercel automatically creates preview deployments for pull requests and will redeploy when you push to branches.

 ## How to update your deployed site (Beginner-friendly)

 These steps assume you deployed to Vercel and connected your GitHub repository. When you want to update the live site (fix content, add a project, or change styles), follow this simple flow:

 1. Make changes locally

 - Open your project in your editor (VS Code, etc.) and edit files in `src/`, `public/`, or other files as needed.

 2. Test locally

 ```bash
 npm run dev
 # visit the local URL and verify your changes
 ```

 3. Commit your changes to Git

 ```bash
 git status
 git add .
 git commit -m "Describe your change, e.g. Add new project entry"
 ```

 4. Push to GitHub

 If you work on the `main` branch:

 ```bash
 git push origin main
 ```

 If you use a feature branch (recommended):

 ```bash
 git checkout -b feature/add-new-project
 git push -u origin feature/add-new-project
 # then open a Pull Request on GitHub to merge into main
 ```

 5. Vercel auto-deploys

 - After you push, Vercel detects the change and automatically builds and deploys the site.
 - For a feature branch or PR, Vercel creates a preview URL so you can test the change before merging.

 6. Verify deployment

 - Visit the Vercel dashboard or the preview/production URL to confirm the update is live.
 - In case of build errors, open the Vercel deployment logs (Project → Deployments → select deploy → View Logs) to see what failed.

 7. Common extra tasks

 - If you changed `package.json` (added/removed dependencies), Vercel will install new dependencies on build. You can test locally by running `npm install` and `npm run build`.
 - If you generated new images (WebP) locally, decide whether to commit them to `public/images/` or run the image conversion in CI. If you commit generated images, push them along with your changes.
 - If your change requires environment variables (API keys, etc.), add them in the Vercel dashboard under Project Settings → Environment Variables. Do not commit secrets to the repo.

 8. Manual deploy (optional)

 If you prefer to trigger a deploy from your machine, you can use the Vercel CLI:

 ```powershell
 npm i -g vercel
 vercel login
 cd path/to/abdikani-portfolio
 vercel --prod
 ```

 This will publish a production deployment.

 9. Rollback (if needed)

 - In the Vercel dashboard, open Project → Deployments → find the previous successful deployment and click **Rollback**.

 ## Troubleshooting tips

 - Build fails with `sharp` errors on Vercel: install `sharp` as a dev dependency and ensure your Node version matches Vercel's runtime. Alternatively, generate WebP images locally and commit them to `public/images/` so the build doesn't need to run `sharp`.
 - 404 for `/favicon.ico`: ensure `public/favicon.ico` exists. This repo includes `public/favicon.ico` (SVG copied earlier). If a browser doesn't show the icon, consider generating a proper ICO file.
 - If changes don't show after push: check Vercel build logs and verify the branch was connected; also try clearing browser cache or visiting the deployment preview URL.

 ## Folder structure

 ```
 abdikani-portfolio/
 ├─ public/
 │  └─ images/
 ├─ src/
 │  ├─ assets/
 │  ├─ components/
 │  ├─ hooks/
 │  ├─ pages/
 │  ├─ App.jsx
 │  └─ main.jsx
 ├─ index.html
 ├─ package.json
 └─ vite.config.js
 ```

 ## Image conversion (JPEG/PNG -> WebP) — local workflow

 The repo includes scripts to convert raster images in `public/images/` into responsive WebP variants using `sharp`.

 Quick steps (Windows PowerShell):

 ```powershell
 npm install --save-dev sharp
 npm run images:convert
 # or run the watcher during development
 npm run images:watch
 ```

 If you prefer not to build native modules locally, you can: commit generated WebP images, or add a CI step to run image conversion on push.

 ## License

 MIT — Free to use and modify. © Abdikani Ahmed Abdi

 ---

 If you want, I can add a simple GitHub Actions workflow that runs `npm run build` and optionally the image conversion on every push to `main` so your site is always buildable in CI.
