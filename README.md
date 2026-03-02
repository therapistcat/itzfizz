# Scroll-Driven Hero Section Animation

Next.js + Tailwind + GSAP hero animation with scroll-driven motion and static export support.

## Stack

- Next.js (App Router)
- React
- Tailwind CSS
- GSAP

## Run Locally

```bash
npm install
npm run dev
```

## Build Locally

```bash
npm run build
```

This generates a static export in `out/`.

## Deploy on GitHub Pages (Recommended)

This project already includes a workflow file at `.github/workflows/deploy.yml`.

### 1. Push project to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### 2. Enable Pages in GitHub settings

1. Open your repo on GitHub.
2. Go to `Settings` -> `Pages`.
3. Under `Build and deployment`, set `Source` to `GitHub Actions`.

### 3. Trigger deployment

- Push to `main`, or run the workflow manually from `Actions`.
- Workflow will build and publish the `out/` folder automatically.

### 4. Live URL

```text
https://<your-username>.github.io/<your-repo-name>/
```

Note: `next.config.mjs` auto-sets `basePath` and `assetPrefix` on GitHub Actions.

## Deploy on Render

Use a **Static Site** service (not a Web Service).

### Render settings

- Build Command: `npm ci && npm run build`
- Publish Directory: `out`
- Node Version: `20` (recommended)

### Steps

1. Push your code to GitHub.
2. In Render dashboard, click `New` -> `Static Site`.
3. Connect your GitHub repo.
4. Add the settings above.
5. Click `Create Static Site`.

Render will auto-deploy on every push to your selected branch.

## Troubleshooting

- If dev server behaves oddly, stop all running dev terminals and run:

```bash
npm run clean
npm run dev
```

- If GitHub Pages shows old assets, re-run the workflow from `Actions`.

## Submission Links

- Live webpage: `https://<your-username>.github.io/<your-repo-name>/` or your Render URL
- GitHub repository: `https://github.com/<your-username>/<your-repo-name>`
