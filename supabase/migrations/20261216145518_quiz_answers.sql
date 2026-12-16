create table public.quiz_answers (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  quiz_id text not null,
  is_correct boolean not null,
  answered_at timestamptz not null default now(),
  primary key (user_id, quiz_id)
);

comment on table public.quiz_answers is 'First answer per signed-in user and quiz; correctness is computed server-side from the Markdown content.';

alter table public.quiz_answers enable row level security;

create policy "own quiz select" on public.quiz_answers
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "own quiz insert" on public.quiz_answers
  for insert to authenticated with check ((select auth.uid()) = user_id);

grant select, insert on public.quiz_answers to authenticated;
revoke all on public.quiz_answers from anon;
