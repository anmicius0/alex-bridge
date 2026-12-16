-- Least privilege: the API roles get only what the app uses. RLS still
-- decides which rows; these grants decide which operations and columns.
revoke all on public.profiles, public.registrations, public.quiz_answers, public.admins
  from anon, authenticated;

grant select on public.profiles to authenticated;
grant update (full_name, phone, dbv_number, updated_at) on public.profiles to authenticated;

grant select, delete on public.registrations to authenticated;
-- user_id for admin bookings (RLS: own row or admin); note stays server-only.
grant insert (user_id, event_slug, event_title) on public.registrations to authenticated;

grant select, insert on public.quiz_answers to authenticated;
grant select on public.admins to authenticated;

-- Shape checks, so direct API calls cannot store what the app would reject.
alter table public.profiles
  add constraint profiles_full_name_len check (char_length(full_name) <= 120),
  add constraint profiles_phone_e164 check (phone ~ '^\+[1-9][0-9]{6,14}$'),
  add constraint profiles_dbv_number_len check (char_length(dbv_number) <= 40);

alter table public.registrations
  add constraint registrations_event_slug_format
    check (event_slug ~ '^[a-z0-9][a-z0-9/-]{0,199}$'),
  add constraint registrations_event_title_len
    check (char_length(event_title) between 1 and 300),
  add constraint registrations_note_len check (char_length(note) <= 1000);

-- Sign-up metadata is client-supplied: clamp it instead of failing sign-up.
create or replace function public.handle_new_user()
 returns trigger
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  phone text := nullif(new.raw_user_meta_data->>'phone', '');
begin
  insert into public.profiles (id, full_name, phone)
  values (
    new.id,
    left(new.raw_user_meta_data->>'full_name', 120),
    case when phone ~ '^\+[1-9][0-9]{6,14}$' then phone end
  );
  return new;
end; $function$;
