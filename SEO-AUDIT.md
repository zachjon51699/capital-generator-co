# Capitol Generators SEO audit (2026-12-09)

On-page SEO and conversion pass on the existing Next.js site. The parish Louisiana map from the local checkout is kept. No rebuild. No Netlify deploy. No merge of PR #2.

Canonical host in config remains `https://www.capitalgeneratorco.com`. Production today is `https://capitol-generators.netlify.app`. This pass does **not** 301 the Netlify subdomain.

## Original issues

- Homepage title and H1 targeted “Louisiana” instead of the primary geo (Greater Baton Rouge / Baton Rouge).
- Marketing copy leaned defensive (“we don’t invent licenses/reviews”) instead of benefits (cooling, automatic restore, quote).
- Form CTAs were consultation-only; quote language was missing.
- Sticky mobile CTA stayed on top of the form band.
- Primary Greater Baton Rouge cities (Geismar, Dutchtown, Central, Zachary, Walker, Watson, St. Gabriel, Port Allen, Brusly, Addis) were unpublished stubs / 404s.
- Footer listed every published city and would spam as BR pages shipped.
- Cost page explained variables but had no reusable table for the quote buckets (equipment, ATS, pad, electrical, gas, permits, startup).
- No distinct URL for turnkey-installation intent.
- Manufacturer pages existed and stayed noindex (correct) but titles were thin.
- JSON-LD `areaServed` did not name Baton Rouge / Greater Baton Rouge.

## Improvements

- Homepage title: `Generator Installation Baton Rouge, LA | Capitol Generators`. H1: `Whole-Home Generator Installation in Baton Rouge, LA`. Meta names Prairieville and Gonzales and a free quote.
- Hero states what (automatic standby), where (Greater Baton Rouge), why (heat, fridge, outages), how (free quote).
- CTAs mix “Get a Free Generator Quote,” “Request a Free Consultation,” “Find the Right Generator for Your Home,” and “Get My Generator Estimate.”
- Form still requires first, last, phone, email, ZIP. Optional: square footage, natural gas/propane, notes. Light-grey band unchanged. Sticky mobile CTA hides while the form is on screen.
- Ten unique Greater Baton Rouge city pages published (not doorway templates).
- Footer: featured BR + regional hubs, plus “All service areas.”
- Cost page: `CostBreakdown` table of quote buckets; dollar ranges remain unpublished until verified jobs exist (`site.pricing.publishedRanges`).
- New `/services/turnkey-installation/` for turnkey intent.
- JSON-LD Organization/Service `areaServed` includes Greater Baton Rouge / Baton Rouge. Still no LocalBusiness, ratings, hours, or address.
- `TrustSignals` component exists and renders nothing until flags are on.
- Parish map retained (`LouisianaMap.tsx` + `louisiana-service-map.svg`).

## Pages created

| Path | Intent |
| --- | --- |
| `/service-areas/geismar-la/` | Geismar / Ascension residential |
| `/service-areas/dutchtown-la/` | Dutchtown / Ascension growth |
| `/service-areas/central-la/` | City of Central |
| `/service-areas/zachary-la/` | Zachary |
| `/service-areas/walker-la/` | Walker / Livingston |
| `/service-areas/watson-la/` | Watson / Livingston |
| `/service-areas/st-gabriel-la/` | St. Gabriel / Iberville residential |
| `/service-areas/port-allen-la/` | Port Allen / West Baton Rouge |
| `/service-areas/brusly-la/` | Brusly |
| `/service-areas/addis-la/` | Addis |
| `/services/turnkey-installation/` | Turnkey installation intent |

## Pages updated (selected)

Homepage, service-areas index, Baton Rouge city page, other existing city/service/resource templates, about, contact, free-consultation, FAQ, form, header/footer CTAs, layout default title, JSON-LD helpers, cost page.

Manufacturer routes `/generators/generac/`, `/generators/briggs-stratton/`, `/generators/kohler/` remain **noindex** and out of the sitemap.

## Keyword-to-page map

| Query / cluster | Canonical page | Notes |
| --- | --- | --- |
| Generator installation Baton Rouge | `/` | Primary money page |
| Whole-home generators Baton Rouge / Whole-home generator installation in Baton Rouge | `/` and `/service-areas/baton-rouge-la/` | Home for geo+category; city page for local modifiers |
| Standby generator installation Baton Rouge | `/generators/standby/` | Category; home also uses “automatic standby” |
| Whole-home generator installation (non-geo) | `/generators/whole-home/` | What “whole-home” means |
| Generator installers near me | `/service-areas/` | Map + published cities |
| Whole-house generator installation cost | `/generators/installation-cost/` | Supported by `/resources/blog/whole-home-generator-cost-louisiana/` |
| Residential generator installation | `/services/residential-installation/` | |
| Turnkey generator installation | `/services/turnkey-installation/` | New |
| Automatic standby generators / ATS | `/services/automatic-transfer-switches/` | Article: how ATS works |
| Natural gas generators | `/generators/natural-gas/` | |
| Propane / home backup generators (fuel) | `/generators/propane/` | |
| Generator sizing / what size | `/generators/sizing/` | Article: what-size-generator-do-i-need |
| Generac generators Baton Rouge / Generac installation | `/generators/generac/` | **noindex** until dealer verified |
| Kohler / Rehlko | `/generators/kohler/` | **noindex** |
| Briggs & Stratton | `/generators/briggs-stratton/` | **noindex** |
| Prairieville / Gonzales / Denham Springs / etc. | `/service-areas/{city}-la/` | Unique titles, H1s, copy |
| Hurricane backup | `/resources/hurricane-preparedness/` | |

No new blog posts: existing articles already cover cost, sizing, fuel, ATS, HVAC, hurricane, portable vs standby, maintenance, and worth-it.

## Not published (and why)

| Item | Why |
| --- | --- |
| Dollar prices / ranges | No documented completed jobs. Table is structural only until `site.pricing.publishedRanges` is true. |
| Street address / LocalBusiness schema | `site.contact` address fields empty. |
| Phone / click-to-call | Phone empty. Form is the contact path. |
| Authorized dealer badges | `site.manufacturers.*.authorizedDealer` is false. Brand URLs stay noindex. |
| License / insurance numbers | `site.licensing.verified` is false. |
| Reviews, job photos, financing, warranties | Trust flags off; `TrustSignals` renders nothing. |
| Maintenance / repairs / 24/7 emergency | Not offered. Competitors advertise these; we do not copy. |
| Metairie and other thin city stubs | Stay 404 until unique copy exists. Secondary published cities (Hammond, Covington, Mandeville, Slidell, New Orleans, Lafayette, Houma, Thibodaux) kept. |
| GoHighLevel live capture | Webhook still env-only (`GHL_WEBHOOK_URL`). Submissions succeed without CRM if unset (`accepted-without-crm`). |
| Custom-domain 301s from `*.netlify.app` | Domain `capitalgeneratorco.com` is in config but not verified as the live host. Do not 301 the Netlify subdomain yet. |
| GA4 / GTM / Ads / GSC IDs | Still env placeholders. Events wired: `lead_submit` (success only), `phone_click`, `email_click`, `consultation_click`. |

## Competitor gaps (Greater Baton Rouge)

Looked up, not copied:

- **Gengatorz Power Systems** (gengatorz.com) — Baton Rouge + Thibodaux addresses, phone, 24/7, multi-brand, repairs/maintenance, financing offers.
- **Optimize Generator People** (optimizegp.com) — Generac Prestige dealer, install counts, 15+ years, turnkey + maintenance, 24/7.
- **Generator Supercenter Heartland** — Baton Rouge showroom, Generac, financing, turnkey timelines.
- **GSE Integrated**, **Steadfast Electric (Kohler)** — local electrical shops with generator departments, permits, maintenance plans.

Gaps they have that we **cannot** claim yet: dealer status, license numbers, phones, showrooms, reviews, emergency service, maintenance contracts, published prices.

Gaps we can own without those claims: unique Greater Baton Rouge city pages, honest HVAC-first sizing, parish-aware permitting notes, no doorway copy, and a quote form that is actually the conversion path.

## Technical checklist

- Unique titles/H1s, canonicals via `buildMetadata`, trailingSlash, sitemap of published URLs, robots disallow on brand + API routes.
- One H1 per template. Breadcrumbs + FAQ/Service/WebPage JSON-LD retained.
- Images: existing `next/image` WebP/AVIF, hero `priority`, below-fold default lazy.
- Form POST `/api/lead/` unchanged besides copy; honeypot and rate limit kept.

## Verify locally

- `next dev` at http://127.0.0.1:3000/
- Production `next build` on this branch before PR.
