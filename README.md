# DevOnCrocs

AI-Forward Web Developer & Automation Studio portfolio (2008–Present), built with Next.js App Router, TypeScript, Tailwind CSS, and Phosphor Icons, configured for static export on GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## Static Build (GitHub Pages)

```bash
npm run build
```

This generates the static site in `./out` (`output: "export"`, `images: { unoptimized: true }`).

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g. `DevOnCrocs`).
2. Add the remote and push `main`:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repository settings, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. The included workflow at `.github/workflows/deploy.yml` will automatically build and deploy `./out` on every push to `main`.
