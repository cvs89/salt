# SALT Worldwide: contact form mail
The Next.js node route `POST /api/contact` submits via the official Resend REST API. Recipient is fixed to **getsalt@saltworldwide.in**. The visitor's email is Reply-To, never the From address. No customer auto-response or additional email is sent. Success means accepted by Resend, not confirmed inbox delivery.

## Client setup
1. Create or open a client-owned Resend account at https://resend.com/.
2. In Domains, add `notify.saltworldwide.in` as a dedicated sending subdomain. Have the domain administrator add only the verification and sending DNS records shown by Resend; leave the root domain's existing MX/mail hosting untouched. Verify the sending domain.
3. Create a Sending access key limited to that domain. Store the secret only in the deployment host's server-side environment variables, and in an ignored local `.env.local` if needed for an authorized test. Never use a NEXT_PUBLIC variable, commit a real key, or paste one into a public issue or chat.
4. Set:
   ```dotenv
   RESEND_API_KEY=<client-owned sending key>
   RESEND_FROM_EMAIL="SALT Website <enquiries@notify.saltworldwide.in>"
   ```
5. Rebuild/redeploy the V3 preview with the secrets. Submit one clearly marked test after the client agrees, and confirm inbox delivery and Reply-To. Check the Resend Emails dashboard if delivery fails. Ensure client privacy notice covers enquiry processing and the client approves Resend as a processor.

## Testing and safeguards
Run `node --test tests/contact.test.cjs` and `npm run build`. The tests use a fake provider; no actual emails are sent. Missing config returns 503; API/network failures do not clear the visitor's input. The route validates size, name/email, service choices, origin and a honeypot. The rate limits are five requests per IP and 50 per running instance per ten minutes; this is best-effort in serverless or distributed deployments. Configure a host/WAF rate limit or bot challenge before exposing to sustained high-volume traffic, and monitor the account's quotas. Identical accepted payloads are deduplicated by Resend's idempotency key for 24 hours.

Reference: https://resend.com/docs/api-reference/emails/send-email

## Verification (30 December 2026)
- Production Next.js build/type checks passed; the contact endpoint is a dynamic Node route.
- All five automated route tests passed (configuration, validation, fixed recipient and idempotency, provider errors, rate limits).
- Chromium browser tests on the production build: 390px mobile success with mocked provider 200, 1440px desktop simulated upstream error 502 (form retained), 390px mobile no key 503 (form retained). Selected service and reply address appeared in the mock email payload. No horizontal overflow or page JavaScript exceptions in these checks.
- No actual credentials, external email delivery, client DNS changes, or live production deployment were performed. A client-authorized inbox test is required after configuration.
