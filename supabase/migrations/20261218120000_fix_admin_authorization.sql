drop policy if exists "Users can check their own admin status" on public.admin_users;
create policy "Users can check their own admin status"
on public.admin_users for select
to authenticated
using (user_id = auth.uid());

insert into public.admin_users (user_id)
select u.id
from auth.users u
where lower(u.email) = 'admin@thegeorgehopenestfoundation.org'
on conflict (user_id) do nothing;
