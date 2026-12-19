# Deployment Guide

The app is a static site (`npm run build` → `out/`). Any static host works; **Cloudflare Pages (free, commercial use allowed)** is recommended.

## 1. Repository
```bash
git init && git add . && git commit -m "Terracotta app"
# push to a private GitHub repo owned by the business
```
`.env*.local` is git-ignored. Never commit real values beyond the public client ID.

## 2. Staging on Cloudflare Pages
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose the repo.
2. Framework preset: *None*. Build command: `npm ci --legacy-peer-deps && npm run build`. Output directory: `out`. Node 22.
3. Environment variables: `NEXT_PUBLIC_DATA_MODE=public`, `NEXT_PUBLIC_APP_URL=https://<project>.pages.dev` (later `live` + `NEXT_PUBLIC_WIX_CLIENT_ID`).
4. Deploy → you get `https://<project>.pages.dev` (preview URL for the owner's phone).
5. Optional headers file `public/_headers`:
```
/sw.js
  Cache-Control: no-cache
/_next/static/*
  Cache-Control: public, max-age=31536000, immutable
```

## 3. Production domain (needs owner approval)
Add a custom domain `app.terracottavenao.com` in Cloudflare Pages → it shows one CNAME record to create at the DNS provider of terracottavenao.com. The existing Wix website and its DNS records are not touched.

## 4. Wix live mode
Follow `WIX_CONNECTION_GUIDE.md`, set the env vars, redeploy, run the owner test checklist.

## 5. QR code / sharing
`npm run qr -- https://app.terracottavenao.com` writes `docs/qr-app.png` for print / Instagram / WhatsApp.

## 6. Monitoring & updates
- Cloudflare Web Analytics (free, cookieless) for traffic; uptime via any free monitor on `/`.
- Every push to `main` deploys; pull-request branches get their own preview URLs.
- The service worker shows "New version available" and updates on tap.

## 7. Rollback
Cloudflare Pages → Deployments → choose a previous deployment → *Rollback*. Instant, no rebuild.

## Local development
```bash
npm ci --legacy-peer-deps
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck && npm run lint && npm test && npm run e2e
```
