# Capitol Generators

Production website for a planned residential standby generator company serving South Louisiana.

- **Stack:** Next.js App Router, TypeScript, Tailwind CSS
- **Domain:** https://capitolgenerators.com
- **Default mode:** operational (consultation requests; public phone published; license and dealer claims stay off until verified)

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
npm start
```

## Configuration

Edit `src/config/site.ts` to fill verified phone, email, address, licensing, manufacturer, and trust flags. Click-to-call and LocalBusiness schema unlock only when those values are present. Do not invent them.

## Integrations

- [Environment variables](docs/environment-variables.md)
- [GoHighLevel Private Integration](docs/gohighlevel.md)
- [Google Tag Manager](docs/google-tag-manager.md)
- [Deployment](docs/deployment.md)

## Content

- Services: `src/content/services.ts`
- Locations: `src/content/locations.ts` (`published: true` plus unique copy to go live)
- Articles: `src/content/articles.ts`
- Brand drafts: `src/content/brands.ts` (planned Generac, Briggs & Stratton, and Kohler lineup; noindex until a dealer relationship exists)

## Honesty rules

This site must not claim licenses, insurance, dealer status, phone numbers, addresses, reviews, completed jobs, financing, or warranties until those facts are verified in `site.ts`.
