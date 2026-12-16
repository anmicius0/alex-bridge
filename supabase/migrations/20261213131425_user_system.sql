create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  dbv_number text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "own profile select" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "own profile update" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create table public.registrations (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_slug text not null,
  event_title text not null,
  note text,
  created_at timestamptz not null default now(),
  unique (user_id, event_slug)
);
create index registrations_event_slug_idx on public.registrations(event_slug);
alter table public.registrations enable row level security;
create policy "own reg select" on public.registrations for select to authenticated using ((select auth.uid()) = user_id);
create policy "own reg insert" on public.registrations for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own reg delete" on public.registrations for delete to authenticated using ((select auth.uid()) = user_id);

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create function public.delete_own_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  delete from auth.users where id = auth.uid();
end; $$;
revoke execute on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

insert into storage.buckets (id, name, public) values ('downloads', 'downloads', false);
create policy "members read downloads" on storage.objects for select to authenticated using (bucket_id = 'downloads');
