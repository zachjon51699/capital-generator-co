# Environment variables

Copy `.env.example` locally. Do not commit secrets.

| Name | Where it is read | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Browser | Google Tag Manager container, e.g. `GTM-XXXX` |
| `NEXT_PUBLIC_GA4_ID` | Documented for GTM; not injected directly | GA4 measurement ID to configure inside GTM |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | Documented for GTM | Google Ads ID to configure inside GTM |
| `NEXT_PUBLIC_META_PIXEL_ID` | Documented for GTM | Meta Pixel ID to configure inside GTM |
| `GHL_WEBHOOK_URL` | Server (`src/app/api/lead/route.ts`) | GoHighLevel inbound webhook |
| `GHL_WEBHOOK_SECRET` | Server | Optional bearer token sent as `Authorization: Bearer …` |

Public `NEXT_PUBLIC_*` values are not secrets. CRM webhook values are secrets: never prefix them with `NEXT_PUBLIC_`, never send them to analytics, and never log the payload in production.

If `GHL_WEBHOOK_URL` is empty, valid form submissions are still accepted so the site can be demonstrated. Connect the webhook before treating leads as delivered to a CRM.
