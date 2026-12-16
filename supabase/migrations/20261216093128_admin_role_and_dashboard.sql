create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;
create policy "own admin row select" on public.admins for select to authenticated
  using ((select auth.uid()) = user_id);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where user_id = (select auth.uid())) $$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Admins read/update every profile; read/insert/delete every registration.
create policy "admin profile select" on public.profiles for select to authenticated
  using ((select public.is_admin()));
create policy "admin profile update" on public.profiles for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin reg select" on public.registrations for select to authenticated
  using ((select public.is_admin()));
create policy "admin reg insert" on public.registrations for insert to authenticated
  with check ((select public.is_admin()));
create policy "admin reg delete" on public.registrations for delete to authenticated
  using ((select public.is_admin()));

-- Users with auth details (email etc. live in auth.users).
create or replace function public.admin_list_users()
returns table (
  id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz,
  email_confirmed boolean, full_name text, phone text, dbv_number text,
  is_admin boolean, registration_count bigint
) language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  return query
    select u.id, u.email::text, u.created_at, u.last_sign_in_at,
           u.email_confirmed_at is not null, p.full_name, p.phone, p.dbv_number,
           exists (select 1 from public.admins a where a.user_id = u.id),
           (select count(*) from public.registrations r where r.user_id = u.id)
    from auth.users u left join public.profiles p on p.id = u.id
    order by u.created_at desc;
end $$;

create or replace function public.admin_set_admin(target uuid, make_admin boolean)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if target = auth.uid() and not make_admin then raise exception 'cannot remove own admin role'; end if;
  if make_admin then
    insert into public.admins (user_id) values (target) on conflict do nothing;
  else
    delete from public.admins where user_id = target;
  end if;
end $$;

create or replace function public.admin_delete_user(target uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if not public.is_admin() then raise exception 'forbidden' using errcode = '42501'; end if;
  if target = auth.uid() then raise exception 'cannot delete own account here'; end if;
  delete from auth.users where id = target;
end $$;

revoke execute on function public.admin_list_users(), public.admin_set_admin(uuid, boolean), public.admin_delete_user(uuid) from public, anon;
grant execute on function public.admin_list_users(), public.admin_set_admin(uuid, boolean), public.admin_delete_user(uuid) to authenticated;

-- The first admin was seeded by email in the applied migration; the address is
-- omitted here. Seed admins with:
--   insert into public.admins (user_id) select id from auth.users where email = '<email>';
