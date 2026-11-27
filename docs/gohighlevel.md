# GoHighLevel integration

Lead forms `POST` JSON to `/api/lead/`. After validation, rate limiting, and spam checks, the server posts to `GHL_WEBHOOK_URL` when that variable is set.

## Payload

```json
{
  "source": "capital-generator-co-website",
  "mode": "operational",
  "leadType": "interest",
  "page": "/free-consultation/",
  "firstName": "",
  "lastName": "",
  "phone": "",
  "email": "",
  "postalCode": "",
  "squareFootage": "",
  "fuel": "natural-gas",
  "timeline": "Just researching",
  "comments": "",
  "tags": ["website", "operational", "south-louisiana"],
  "attribution": {
    "utm_source": "",
    "utm_medium": "",
    "utm_campaign": "",
    "utm_content": "",
    "utm_term": "",
    "gclid": "",
    "gbraid": "",
    "wbraid": "",
    "landing_page": "",
    "referrer": ""
  }
}
```

Map those fields onto a GHL inbound webhook / form. Suggested GHL fields: first name, last name, phone, email, postal code, and custom fields for fuel, timeline, square footage, comments, landing page, and UTMs.

## Test

1. Create an inbound webhook in GHL and paste the URL into `GHL_WEBHOOK_URL`.
2. Optional: set `GHL_WEBHOOK_SECRET` and verify the bearer header in GHL (or a proxy).
3. Submit the site form with a real test contact.
4. Confirm the contact appears in GHL with tags and attribution.
5. Confirm the website shows the success state only after HTTP 2xx from GHL.
6. Confirm `lead_submit` fires in the dataLayer only after that success.

If GHL returns an error, the site shows a failure message and does **not** fire `lead_submit`.
