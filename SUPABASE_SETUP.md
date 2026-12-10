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
  ADMIN_EMAIL=admin@example.org \
  RESEND_FROM_EMAIL="TGHF <notifications@example.org>" \
  SITE_URL=https://your-tghf-site.example
```

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided automatically by Supabase Edge Functions.

## 4. Resend domain setup

1. Create a Resend account.
2. Verify the domain used for `RESEND_FROM_EMAIL`.
3. Set `ADMIN_EMAIL` to the address that should receive impact notifications.
4. Test a published impact action and inspect the Edge Function logs.

Email failure does not roll back a saved or published impact.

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
- `DONATION_ADMIN_EMAIL`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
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
  DONATION_ADMIN_EMAIL=donations@example.org \
  RESEND_API_KEY=re_xxx \
  RESEND_FROM_EMAIL="TGHF <donations@example.org>" \
  SITE_URL=https://your-tghf-site.example
```

The Flutterwave Standard Checkout request is initialized only by the `donate-init` Edge Function. Amounts, currencies, donor information, and pending records are validated and stored server-side.

Payment success is confirmed only after `verify-donation` independently verifies the Flutterwave transaction reference, amount, and currency. `/donation/result` does not mark a payment successful itself.

The `flutterwave-webhook` function verifies the `verif-hash` header and then independently invokes `verify-donation`. Use test credentials until NGN and USD test payments, cancellations, failures, duplicate webhook deliveries, and delayed webhook behavior have been verified.

To switch to live, replace test credentials with live credentials, set `FLW_ENVIRONMENT=live`, update the callback and webhook URLs, and reconfigure the live Flutterwave dashboard. Verify live payment methods and settlement with Flutterwave; USD acceptance may require Flutterwave account approval and may settle differently from NGN.
