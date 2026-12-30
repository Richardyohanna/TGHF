# TGHF Impact CMS Setup

## 1. Create Supabase

1. Create a new Supabase project.
2. In the Supabase SQL editor, run:
   `supabase/migrations/20261208090000_create_impacts_cms.sql`
3. Create the first authenticated administrator:
   - Create the user in **Authentication > Users**.
   - In SQL editor, add their user ID to `public.admin_users`:

```sql
insert into public.admin_users (user_id)
values ('00000000-0000-4000-8000-000000000000');
```

Replace the example UUID with the user ID shown in Supabase Authentication.

Do not enable public registration in the application. Only the Supabase project owner should create administrator accounts.

The migration `supabase/migrations/20261218120000_fix_admin_authorization.sql`
adds a self-only `admin_users` read policy and registers the confirmed
`admin@thegeorgehopenestfoundation.org` account. It does not grant administrator
access to other authenticated users.

## 2. Configure the frontend

Copy `.env.example` to `.env` and set:

```text
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Do not put `SUPABASE_SERVICE_ROLE_KEY` or `RESEND_API_KEY` in a `VITE_` variable.

Restart `npm run dev` after changing environment variables.

## 3. Deploy the notification function

Install the Supabase CLI and authenticate it, then run:

```bash
supabase login
supabase link --project-ref your-project-ref
supabase db push
supabase functions deploy send-impact-notification
```

Set server-only function secrets:

```bash
supabase secrets set \
  RESEND_API_KEY=re_xxx \
  ADMIN_EMAIL=contact@thegeorgehopenestfoundation.org \
  ADMIN_RESEND_FROM_EMAIL="TGHF Administration <admin@thegeorgehopenestfoundation.org>" \
  CONTACT_RESEND_FROM_EMAIL="The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" \
  RESEND_FROM_EMAIL="The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" \
  SITE_URL=https://your-tghf-site.example
```

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided automatically by Supabase Edge Functions.

## 4. Resend domain setup

1. Verify the `thegeorgehopenestfoundation.org` sending domain in Resend.
2. Verify that `contact@thegeorgehopenestfoundation.org`,
   `donation@thegeorgehopenestfoundation.org`, and
   `admin@thegeorgehopenestfoundation.org` are allowed sender identities.
3. Set `ADMIN_EMAIL` to the existing TGHF contact inbox:
   `contact@thegeorgehopenestfoundation.org`.
4. Test a published impact action and inspect the Edge Function logs.

Email failure does not roll back a saved or published impact.

## Public form submissions

The Contact, Partner, Sponsor, donation-enquiry, and resource-offer forms use the `submit-submission`
Edge Function. It saves submissions before attempting Resend notification delivery.
Public visitors cannot read or change submission records; authenticated administrators
can read them through the `public.is_admin()` policy. No newsletter signup form currently
uses the submissions endpoint. Sponsorship `estimatedAmount` and `currency` are stored
as separate typed values in the existing `form_data` JSONB. The donation enquiry
uses the `donation-enquiry` submission type; apply its migration with `supabase db push`.

Initialize and link the Supabase project if it has not already been linked, then apply
the submissions table and rate-limit function migration and deploy the Edge Function.
JWT verification is disabled because the form is public and applies its own validation
and rate limits:

```bash
supabase login
supabase link --project-ref <project-ref>
supabase db push
supabase functions deploy submit-submission --no-verify-jwt
```

Set function secrets in the linked Supabase project from PowerShell:

```powershell
$rateLimitSecret = node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))"
supabase secrets set `
  "RESEND_API_KEY=re_xxx" `
  "ADMIN_EMAIL=contact@thegeorgehopenestfoundation.org" `
  "ADMIN_RESEND_FROM_EMAIL=TGHF Administration <admin@thegeorgehopenestfoundation.org>" `
  "CONTACT_RESEND_FROM_EMAIL=The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" `
  "RESEND_FROM_EMAIL=The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" `
  "SITE_URL=https://your-tghf-site.example" `
  "SUBMISSION_RATE_LIMIT_SECRET=$rateLimitSecret"
```

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are supplied by Supabase Edge
Functions. Keep Resend and rate-limit secrets in Supabase Function secrets, not in
Vite variables. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the
frontend environment to point at the same project. Local Vite origins on ports 5173
and 4173 are allowed for development; set `SITE_URL` to the exact production origin.
The deployed endpoint is
`https://<project-ref>.supabase.co/functions/v1/submit-submission`; the frontend
builds this URL from `VITE_SUPABASE_URL` using `supabase.functions.invoke`.

For local development, start the local Supabase stack, apply migrations, then serve
the functions using a local-only, git-ignored secrets file:

```powershell
supabase start
supabase db push --local
supabase functions serve --no-verify-jwt --env-file supabase/.env.local
```

The function accepts six request types: contact, partnership, sponsorship,
donation-enquiry, food-donation, and resource-donation. Donation enquiries are emailed
to the configured `ADMIN_EMAIL` contact inbox, with the donor email as Reply-To; a
branded acknowledgement is sent to the donor. Payment checkout is temporarily not
rendered in the public donation modal; the existing payment integration code remains
available for later re-enabling. A per-browser request ID prevents duplicate
records on retry, a honeypot rejects basic bots, and the function limits each source
IP to five attempts per minute. Resend failures leave the database record intact and
return `notificationSent: false`; the donation form reports delivery failures instead
of claiming success.

## 5. Password reset

The admin login page uses Supabase password reset emails. Configure the Supabase Auth redirect URL to include:

```text
https://your-tghf-site.example/admin/login
```

For local testing, also add:

```text
http://localhost:5173/admin/login
```

## 6. Public and admin routes

- `/admin/login`
- `/admin`
- `/admin/impacts`
- `/admin/impacts/new`
- `/admin/impacts/:id/edit`
- `/impact`
- `/impact/:slug`

Only published impacts are visible to public visitors. Draft and unpublished impacts are excluded by both the public RLS policy and public frontend queries.

## 7. Flutterwave donation setup

Run `supabase/migrations/20261208093000_create_donations.sql` after the Impact migration.

Set these frontend and server values:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `FLW_SECRET_KEY`
- `FLW_SECRET_HASH`
- `FLW_ENVIRONMENT=test`
- `FLW_REDIRECT_URL=https://your-tghf-site.example/donation/result`
- `ADMIN_EMAIL`
- `ADMIN_RESEND_FROM_EMAIL`
- `RESEND_API_KEY`
- `CONTACT_RESEND_FROM_EMAIL`
- `DONATION_RESEND_FROM_EMAIL`
- `SITE_URL`

`FLW_PUBLIC_KEY` is retained for Flutterwave dashboard/client compatibility, but server-side Standard Checkout and verification use `FLW_SECRET_KEY`. Never expose it with a `VITE_` prefix.

Deploy and configure the donation functions:

```bash
supabase functions deploy donate-init
supabase functions deploy verify-donation
supabase functions deploy flutterwave-webhook
```

Set the Flutterwave webhook URL in the Flutterwave dashboard to:

```text
https://<project-ref>.supabase.co/functions/v1/flutterwave-webhook
```

Set the Flutterwave dashboard webhook secret to the exact value stored in `FLW_SECRET_HASH`.

Set function secrets:

```bash
supabase secrets set \
  FLW_SECRET_KEY=FLWSECK_TEST_xxx \
  FLW_SECRET_HASH=your-flutterwave-webhook-secret-hash \
  FLW_ENVIRONMENT=test \
  FLW_REDIRECT_URL=https://your-tghf-site.example/donation/result \
  ADMIN_EMAIL=contact@thegeorgehopenestfoundation.org \
  ADMIN_RESEND_FROM_EMAIL="TGHF Administration <admin@thegeorgehopenestfoundation.org>" \
  RESEND_API_KEY=re_xxx \
  DONATION_RESEND_FROM_EMAIL="The George Hopenest Foundation <donation@thegeorgehopenestfoundation.org>" \
  CONTACT_RESEND_FROM_EMAIL="The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" \
  RESEND_FROM_EMAIL="The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" \
  SITE_URL=https://your-tghf-site.example
```

The Flutterwave Standard Checkout request is initialized only by the `donate-init` Edge Function. Amounts, currencies, donor information, and pending records are validated and stored server-side.

Payment success is confirmed only after `verify-donation` independently verifies the Flutterwave transaction reference, amount, and currency. `/donation/result` does not mark a payment successful itself.

The `flutterwave-webhook` function verifies the `verif-hash` header and then independently invokes `verify-donation`. Use test credentials until NGN and USD test payments, cancellations, failures, duplicate webhook deliveries, and delayed webhook behavior have been verified.

To switch to live, replace test credentials with live credentials, set `FLW_ENVIRONMENT=live`, update the callback and webhook URLs, and reconfigure the live Flutterwave dashboard. Verify live payment methods and settlement with Flutterwave; USD acceptance may require Flutterwave account approval and may settle differently from NGN.

## 8. Branded email notifications

The shared responsive HTML and plain-text templates use the official PNG logo at
`https://frjyiiehejrwscroykna.supabase.co/storage/v1/object/public/tghf-impacts/email/tghf-logo.png`,
TGHF blue branding, and escaped user content. The configured Resend domain and the `contact@` and
`donation@` sender identities must remain verified in Resend.
Resend sender verification does not prove those addresses receive mail; confirm the
contact and donation inboxes exist before relying on them as Reply-To destinations.

Apply the email delivery tracking migration after the existing submission and donation
migrations:

```powershell
supabase db push
```

Set these Supabase Function secrets after confirming the sending domain and sender
identities in Resend; do not put the API key in a `VITE_` variable:

```text
RESEND_API_KEY
ADMIN_EMAIL
ADMIN_RESEND_FROM_EMAIL="TGHF Administration <admin@thegeorgehopenestfoundation.org>"
CONTACT_RESEND_FROM_EMAIL="The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>"
DONATION_RESEND_FROM_EMAIL="The George Hopenest Foundation <donation@thegeorgehopenestfoundation.org>"
RESEND_FROM_EMAIL="The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>"
SITE_URL=https://www.thegeorgehopenestfoundation.org
SUBMISSION_RATE_LIMIT_SECRET
```

All administrator notifications use `ADMIN_EMAIL`, which is required to be the
existing TGHF contact inbox (`contact@thegeorgehopenestfoundation.org`). Internal
notices use the separately verified administration sender. After setting
`RESEND_API_KEY` in the current PowerShell session, configure the required secrets with:

```powershell
$rateLimitSecret = node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))"
supabase secrets set `
  "RESEND_API_KEY=$env:RESEND_API_KEY" `
  "ADMIN_EMAIL=contact@thegeorgehopenestfoundation.org" `
  "ADMIN_RESEND_FROM_EMAIL=TGHF Administration <admin@thegeorgehopenestfoundation.org>" `
  "CONTACT_RESEND_FROM_EMAIL=The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" `
  "DONATION_RESEND_FROM_EMAIL=The George Hopenest Foundation <donation@thegeorgehopenestfoundation.org>" `
  "RESEND_FROM_EMAIL=The George Hopenest Foundation <contact@thegeorgehopenestfoundation.org>" `
  "SITE_URL=https://www.thegeorgehopenestfoundation.org" `
  "SUBMISSION_RATE_LIMIT_SECRET=$rateLimitSecret"
```

Contact, partnership, sponsorship, food-offer, and resource-offer forms send a
personalized visitor acknowledgement plus an administrator notification. Admin
messages come from `TGHF Administration <admin@thegeorgehopenestfoundation.org>`,
go to `ADMIN_EMAIL` (the contact inbox), and use the visitor email as Reply-To.
Visitor confirmations come from the contact sender and use the contact address as
Reply-To. Verified donations send donor receipts from the donation sender with the
donation address as Reply-To; internal donation notices use the administration
sender, go to the contact inbox, and use the donor email as Reply-To. Impact
notifications use the administration sender and go to the contact inbox.

Deploy the updated email functions after the migration and secrets are configured:

```powershell
supabase functions deploy submit-submission --no-verify-jwt
supabase functions deploy verify-donation
supabase functions deploy flutterwave-webhook
supabase functions deploy send-impact-notification
```

Submission email outcomes are tracked separately for visitor and administrator,
allowing a retry of the same idempotent submission to retry only incomplete messages.
Donation receipts use their existing `donation_receipts` records, expiring delivery
claims, and stable Resend idempotency keys; a repeated verification or webhook does
not resend a confirmed receipt. Pending verification or incomplete successful-payment
emails cause the webhook to return a retryable response; payment remains recorded as
successful even if email delivery fails. Resend acceptance is not proof of inbox
delivery; test each sender with real recipient inboxes before claiming delivery is
operational.
