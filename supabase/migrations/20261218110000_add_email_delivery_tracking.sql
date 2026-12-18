alter table public.submissions
  add column if not exists visitor_email_sent_at timestamptz,
  add column if not exists visitor_email_claimed_at timestamptz,
  add column if not exists visitor_email_last_error text,
  add column if not exists admin_email_sent_at timestamptz,
  add column if not exists admin_email_claimed_at timestamptz,
  add column if not exists admin_email_last_error text;

alter table public.donation_receipts
  add column if not exists donor_email_last_error text,
  add column if not exists admin_email_last_error text;
