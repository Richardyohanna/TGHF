create table if not exists public.donations (
  id uuid primary key default gen_random_uuid(),
  tx_ref text not null unique,
  flutterwave_transaction_id text,
  donor_name text,
  donor_email text,
  donor_phone text,
  amount numeric(14,2) not null,
  currency text not null check (currency in ('NGN', 'USD')),
  message text,
  is_anonymous boolean not null default false,
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'successful', 'failed')),
  payment_method text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  paid_at timestamptz
);

create table if not exists public.donation_receipts (
  tx_ref text primary key references public.donations(tx_ref) on delete cascade,
  donor_email_sent_at timestamptz,
  admin_email_sent_at timestamptz,
  donor_email_claimed_at timestamptz,
  admin_email_claimed_at timestamptz,
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.donations enable row level security;
alter table public.donation_receipts enable row level security;

create or replace function public.set_donations_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_donations_updated_at on public.donations;
create trigger set_donations_updated_at
before update on public.donations
for each row execute function public.set_donations_updated_at();

drop policy if exists "Only admins can read donations" on public.donations;
create policy "Only admins can read donations"
on public.donations for select
to authenticated
using (public.is_admin());

drop policy if exists "Only admins can read donation receipts" on public.donation_receipts;
create policy "Only admins can read donation receipts"
on public.donation_receipts for select
to authenticated
using (public.is_admin());

create index if not exists donations_status_created_at_idx
  on public.donations(payment_status, created_at desc);
create index if not exists donations_currency_status_idx
  on public.donations(currency, payment_status);
