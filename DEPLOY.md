# Deploying to GitHub Pages

Configured to deploy as a **project page** at
`https://ericknicco.github.io/Dr.Laurent/`.

The build is wired to the `/Dr.Laurent` subpath (in `package.json` →
`"build": "PUBLIC_URL=/Dr.Laurent react-scripts build"`). This is **case-sensitive**
and must exactly match the repo name `Dr.Laurent`.

## First-time setup
1. Push this project to the repo:
   ```bash
   git init
   git add .
   git commit -m "Dr. Laurent dental site"
   git branch -M main
   git remote add origin https://github.com/ERICKNICCO/Dr.Laurent.git
   git push -u origin main
   ```
2. Deploy the built site to a `gh-pages` branch:
   ```bash
   npm run deploy
   ```
   (Builds with the correct subpath, then pushes `build/` to `gh-pages` via the
   `gh-pages` package.)
3. On GitHub: **Settings → Pages → Source = "Deploy from a branch" →
   Branch: `gh-pages` / `/ (root)`** → Save.
4. Wait ~1 minute. Live:
   - Main site: `https://ericknicco.github.io/Dr.Laurent/`
   - Admin:     `https://ericknicco.github.io/Dr.Laurent/admin`

To publish updates later: `npm run deploy` again.

## How deep links work on a static host
GitHub Pages has no server-side routing, so `/Dr.Laurent/admin` (or a refresh)
would normally 404. `public/404.html` catches that, encodes the path, and
redirects to `index.html`, which restores the URL for React Router. Anchor links
(`#about`, `#contact`) keep working because we use `BrowserRouter`.

## Local development is unaffected
`npm start` still serves at `http://localhost:3000/`. The subpath only applies to
production builds.

## Custom domain (optional, later)
Point a domain like `drlaurent.com`: change the build script to `PUBLIC_URL=/`,
set `pathSegmentsToKeep = 0` in `public/404.html`, add a `CNAME` file, redeploy.
