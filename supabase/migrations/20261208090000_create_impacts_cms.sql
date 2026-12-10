create extension if not exists "pgcrypto";

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.impacts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  featured_image text,
  gallery_images jsonb not null default '[]'::jsonb,
  category text,
  location text,
  impact_date date,
  status text not null default 'draft' check (status in ('draft', 'published')),
  is_featured boolean not null default false,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  published_at timestamptz
);

alter table public.admin_users enable row level security;
alter table public.impacts enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

create or replace function public.set_impacts_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_impacts_updated_at on public.impacts;
create trigger set_impacts_updated_at
before update on public.impacts
for each row execute function public.set_impacts_updated_at();

drop policy if exists "Published impacts are public" on public.impacts;
create policy "Published impacts are public"
on public.impacts for select
to anon, authenticated
using (status = 'published');

drop policy if exists "Admins can read all impacts" on public.impacts;
create policy "Admins can read all impacts"
on public.impacts for select
to authenticated
using (public.is_admin());

drop policy if exists "Admins can create impacts" on public.impacts;
create policy "Admins can create impacts"
on public.impacts for insert
to authenticated
with check (public.is_admin());

drop policy if exists "Admins can update impacts" on public.impacts;
create policy "Admins can update impacts"
on public.impacts for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admins can delete impacts" on public.impacts;
create policy "Admins can delete impacts"
on public.impacts for delete
to authenticated
using (public.is_admin());

drop policy if exists "Admins can read admin_users" on public.admin_users;
create policy "Admins can read admin_users"
on public.admin_users for select
to authenticated
using (public.is_admin());

create index if not exists impacts_status_published_at_idx
  on public.impacts(status, published_at desc);
create index if not exists impacts_status_impact_date_idx
  on public.impacts(status, impact_date desc);
create index if not exists impacts_slug_idx
  on public.impacts(slug);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'tghf-impacts',
  'tghf-impacts',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read impact images" on storage.objects;
create policy "Public can read impact images"
on storage.objects for select
to public
using (bucket_id = 'tghf-impacts');

drop policy if exists "Admins can upload impact images" on storage.objects;
create policy "Admins can upload impact images"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'tghf-impacts'
  and public.is_admin()
);

drop policy if exists "Admins can update impact images" on storage.objects;
create policy "Admins can update impact images"
on storage.objects for update
to authenticated
using (bucket_id = 'tghf-impacts' and public.is_admin())
with check (bucket_id = 'tghf-impacts' and public.is_admin());

drop policy if exists "Admins can delete impact images" on storage.objects;
create policy "Admins can delete impact images"
on storage.objects for delete
to authenticated
using (bucket_id = 'tghf-impacts' and public.is_admin());
