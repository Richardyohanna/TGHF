create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  submission_type text not null check (
    submission_type in ('contact', 'partnership', 'sponsorship', 'food-donation', 'resource-donation')
  ),
  full_name text not null,
  email text not null,
  phone text,
  subject text,
  message text,
  form_data jsonb not null default '{}'::jsonb,
  status text not null default 'new' check (status in ('new', 'reviewed', 'closed')),
  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'sent', 'failed')),
  submitted_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.submission_rate_limits (
  key_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

create index if not exists submissions_submitted_at_idx
  on public.submissions(submitted_at desc);
create index if not exists submissions_type_submitted_at_idx
  on public.submissions(submission_type, submitted_at desc);
create index if not exists submission_rate_limits_window_started_at_idx
  on public.submission_rate_limits(window_started_at);

alter table public.submissions enable row level security;
alter table public.submission_rate_limits enable row level security;

revoke all on public.submissions from public, anon, authenticated;
grant select on public.submissions to authenticated;
grant all on public.submissions to service_role;

revoke all on public.submission_rate_limits from public, anon, authenticated;
grant all on public.submission_rate_limits to service_role;

drop policy if exists "Admins can read submissions" on public.submissions;
create policy "Admins can read submissions"
on public.submissions for select
to authenticated
using (public.is_admin());

create or replace function public.consume_submission_rate_limit(
  p_key_hash text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_count integer;
begin
  if length(p_key_hash) <> 64 or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'Invalid rate limit parameters';
  end if;

  delete from public.submission_rate_limits
  where window_started_at < now() - interval '1 day';

  insert into public.submission_rate_limits (key_hash, window_started_at, request_count)
  values (p_key_hash, now(), 1)
  on conflict (key_hash) do update
  set
    window_started_at = case
      when submission_rate_limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
        then now()
      else submission_rate_limits.window_started_at
    end,
    request_count = case
      when submission_rate_limits.window_started_at <= now() - make_interval(secs => p_window_seconds)
        then 1
      else submission_rate_limits.request_count + 1
    end
  returning request_count into current_count;

  return current_count <= p_limit;
end;
$$;

revoke all on function public.consume_submission_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_submission_rate_limit(text, integer, integer)
  to service_role;
