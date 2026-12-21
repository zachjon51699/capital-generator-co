# GoHighLevel integration

Lead forms `POST` JSON to `/api/lead/`. After validation, rate limiting, and spam checks, the server creates or updates the HighLevel contact with a **Private Integration** token.

Private Integration is the production path. Do not depend on an empty `GHL_WEBHOOK_URL`. If both a Private Integration token and a webhook URL are set, only the Private Integration runs (they are not complementary; posting both would duplicate contacts).

## Environment variables

Set these on the host (Netlify production and local `.env.local`). Never commit values. Never prefix them with `NEXT_PUBLIC_`.

| Name | Required | Purpose |
| --- | --- | --- |
| `GHL_PRIVATE_INTEGRATION_TOKEN` | Production | Sub-account Private Integration token. Server-only `Authorization: Bearer` header. |
| `GHL_LOCATION_ID` | If location search is not authorized | HighLevel sub-account / location id. Used when set. If omitted, the server discovers it at runtime from `GET /locations/search`. |
| `GHL_WEBHOOK_URL` | No | Legacy inbound webhook. Used only when the Private Integration token is unset. |
| `GHL_WEBHOOK_SECRET` | No | Optional bearer token for the legacy webhook. |

Do not invent a location id. If search returns no unique location and `GHL_LOCATION_ID` is empty, the form fails with a generic recording error.

## Private Integration scopes

Create the token in the Capitol Generators **sub-account** (not agency) under Settings → Private Integrations.

| Scope | Why |
| --- | --- |
| `contacts.write` | Upsert contact, add tags, create a follow-up note |
| `locations.readonly` | Discover `locationId` when `GHL_LOCATION_ID` is not set |
| `opportunities.readonly` | List pipelines (optional) |
| `opportunities.write` | Create a follow-up opportunity when a pipeline exists (optional) |

## What the server sends

1. `POST https://services.leadconnectorhq.com/contacts/upsert` with `locationId`, name, email, E.164 phone, ZIP, country `US`, and source.
2. `POST /contacts/{id}/tags` with `website`, operating mode, `south-louisiana`, and lead type. Tags are added after upsert so an update does not replace existing tags.
3. If opportunity scopes and a pipeline exist: `POST /opportunities/` on the first pipeline / first stage, status `open`. Duplicate-opportunity errors are ignored.
4. `POST /contacts/{id}/notes` with the rest of the form (fuel, timeline, square footage, comments, page, attribution).

The browser never calls HighLevel. The token never ships to the client.

## Test

1. Put `GHL_PRIVATE_INTEGRATION_TOKEN` in `.env.local`. Optionally set `GHL_LOCATION_ID`.
2. Submit the site form with a real test contact.
3. Confirm the contact appears in HighLevel with a note (and an opportunity if pipelines and scopes allow).
4. Confirm the website shows the success state only after HTTP 2xx from `/api/lead/`.
5. Confirm `lead_submit` fires in the dataLayer only after that success.

If HighLevel cannot be reached or location cannot be resolved, the site shows a failure message and does **not** fire `lead_submit`.
