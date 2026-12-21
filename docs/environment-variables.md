# Environment variables

Copy `.env.example` locally. Do not commit secrets.

| Name | Where it is read | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Browser | Google Tag Manager container, e.g. `GTM-XXXX` |
| `NEXT_PUBLIC_GA4_ID` | Documented for GTM; not injected directly | GA4 measurement ID to configure inside GTM |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Documented for GTM | Google Ads ID to configure inside GTM |
| `NEXT_PUBLIC_META_PIXEL_ID` | Documented for GTM | Meta Pixel ID to configure inside GTM |
| `GHL_PRIVATE_INTEGRATION_TOKEN` | Server (`src/lib/ghl.ts`) | GoHighLevel Private Integration token. Production CRM path. |
| `GHL_LOCATION_ID` | Server (`src/lib/ghl.ts`) | Optional HighLevel location / sub-account id. Discovered from the API when omitted. |
| `GHL_WEBHOOK_URL` | Server (`src/app/api/lead/route.ts`) | Legacy inbound webhook. Unused when the Private Integration token is set. |
| `GHL_WEBHOOK_SECRET` | Server | Optional bearer token sent as `Authorization: Bearer …` for the legacy webhook |

Public `NEXT_PUBLIC_*` values are not secrets. CRM values are secrets: never prefix them with `NEXT_PUBLIC_`, never send them to analytics, never put them in source, PRs, logs, screenshots, or README, and never log the lead payload in production.

If `GHL_PRIVATE_INTEGRATION_TOKEN` is empty and `GHL_WEBHOOK_URL` is empty, valid form submissions are still accepted so the site can be demonstrated. Set the Private Integration token in Netlify before treating leads as delivered to HighLevel.
