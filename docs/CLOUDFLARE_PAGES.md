# Cloudflare Pages deployment preparation

This repo is the unified AWARESPAN public project site, including the 3D hardware visualizer formerly maintained by sip-3d-render. It uses TanStack Start with Nitro's cloudflare_pages preset. The Cloudflare account and production site have **not** been changed or deployed by this work.

## Pages Git integration

- GitHub repository: awarespan/awarespan
- Production branch: main
- Root directory: /
- Build command: npm ci && npm run build
- Build output directory: `dist` (Nitro Cloudflare Pages output; also pinned by `pages_build_output_dir = "./dist"` in `wrangler.toml`).
- Wrangler project name: `awarespan`.
- Compatibility: `nodejs_compat`, matching Nitro's generated worker configuration.
- Node version: 22.20.0 (set NODE_VERSION=22.20.0)
- Production hostname: awarespan.bchbenjamin.in (bind in the AWARESPAN Cloudflare account after review)

The build is server-rendered by Nitro. Do not add a blanket catch-all index.html redirect: it can bypass the generated Pages worker/SSR routing. The Nitro preset supplies the Pages worker and routing manifest.

## Dashboard is a separate private project

The operator dashboard is awarespan/web-app; it has its own Cloudflare Pages setup for dashboard.awarespan.bchbenjamin.in. Apply Cloudflare Access before allowing operators to reach the dashboard. Do not place API secrets in VITE variables.

## Validation

Run npm ci, npm run build and npm run lint.

Review the generated dist output for _worker.js, _routes.json and static assets before configuring Pages. Do not deploy until the build is reviewed and the canonical hostname and Access rules are confirmed in the AWARESPAN Cloudflare account. The backend remains on Render until after the 1 January 2027 demo.
