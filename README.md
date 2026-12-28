# Summit Valor Enterprises

The Summit Valor website is a React and Vite application deployed on Vercel.
Enquiry and consultation forms use the Vercel serverless function at
`/api/contact` to validate submissions and deliver emails with Resend.

## Email configuration

1. Create a Resend account and verify `summitvalor.com.ng` (or the approved
   sending domain) with the DNS records Resend provides.
2. Set these **server-side** environment variables in the Vercel project:
   - `RESEND_API_KEY`: a Resend API key with permission to send from the
     verified domain.
   - `RESEND_EMAIL_DOMAIN`: the verified domain only, for example
     `summitvalor.com.ng`. The sender address is `hello@<domain>`.
3. Configure the variables for the Production environment and redeploy. Only
   enable Preview email delivery when you intend to send real test emails.
4. The admin notification destination is `hello@summitvalor.com.ng`. Each
   contact or consultation submission also sends an acknowledgement to the
   submitted email address.

For local development, put those variables in a private `.env.local` file
and never commit it. `npm run dev` provides `/api/contact` through a local
Vite middleware that calls the same server-side handler. Valid local form
submissions send real emails, so use a controlled inbox when testing. The
Vercel CLI (`vercel dev`) is also supported. Do not prefix mail credentials
with `VITE_`: Vite-prefixed variables are exposed to browser code.

The API validates the submitted fields and same-origin request, checks a
honeypot field, applies a best-effort per-instance IP submission limit, and
uses Resend idempotency keys to reduce duplicate email sends. Vercel serverless
instances do not share in-memory rate-limit state; enable Vercel Firewall or a
shared rate-limit service for stronger production-wide abuse protection.

A successful form state means Resend accepted both email requests. It does not
guarantee delivery to the recipient's inbox; monitor Resend delivery events
and confirm that SPF, DKIM, and DMARC are configured for the sending domain.
The Vercel SPA rewrite intentionally excludes `/api/*` so the contact function
is not rewritten to the static React entry point.

## Validation

Run the production build and the API handler tests:

```sh
npm run build
npm test
```

The API tests mock the Resend endpoint and do not send real emails. After
deploying with verified credentials, test with a controlled inbox and confirm
both the admin notification and client acknowledgement arrive.
