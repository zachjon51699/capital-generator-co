# Google Tag Manager

Set `NEXT_PUBLIC_GTM_ID` to the container ID. The site loads `gtm.js` only when that value is present.

Configure GA4, Google Ads, and Meta Pixel **inside GTM**, using `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, and `NEXT_PUBLIC_META_PIXEL_ID` as documentation for the IDs you paste into GTM. Do not put personal information (name, email, phone) into tags.

## dataLayer events

| Event | When | Fields (no PII) |
| --- | --- | --- |
| `lead_submit` | After the server accepts the form | `lead_type`, `page` |
| `phone_click` | Click-to-call (only if a phone is published) | `page` |
| `email_click` | Mailto click (only if email is published) | `page` |
| `consultation_click` | Primary CTA clicks | `page`, `cta_location` |

`lead_submit` is locked for eight seconds after a success to reduce duplicate conversions.

## Suggested GTM triggers

1. Custom event `lead_submit` → GA4 event + Google Ads conversion + Meta CompleteRegistration (or equivalent). Fire once per event.
2. Custom event `phone_click` / `email_click` / `consultation_click` → GA4 events.
3. Do not use form-start or button-click as the conversion.

## Google Search Console

After launch on https://www.capitalgeneratorco.com, verify the property, submit `https://www.capitalgeneratorco.com/sitemap.xml`, and inspect a homepage URL. Keep brand dealer pages out of the sitemap until they are meant to rank.
