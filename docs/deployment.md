# Deployment

The app is Vercel-ready (`npm run build`).

## Vercel

1. Import the GitHub repository.
2. Framework preset: Next.js.
3. Add environment variables from `docs/environment-variables.md`.
4. Production domain: `capitolgenerators.com` with HTTPS.
5. Do not 301 `capitol-generators.netlify.app` until DNS for `capitolgenerators.com` is live.

## Pre-launch advertising

`site.publicAdvertisingEnabled` stays `false` until Louisiana contractor advertising and licensing requirements are confirmed. Organic pages may still be indexed. Do not run Google Ads / Meta campaigns against `/free-consultation/` until that flag is intentionally turned on and legal review is done.

## Operational switch

When verified phone, email, licensing, and (if used) manufacturer relationships exist:

1. Update `src/config/site.ts`.
2. Set `operatingMode` to `operational`.
3. Flip only the trust flags that are actually verified.
4. Redeploy.

No redesign is required.
