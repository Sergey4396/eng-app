-- Прогресс чек-листов (сейчас — A0): одна строка = одна отметка пользователя по пункту.
-- confidence: 1 — «Не знаю», 2 — «Знаю, но не твёрдо», 3 — «Знаю твёрдо».

create table if not exists public.checklist_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 100),
  confidence smallint not null check (confidence in (1, 2, 3)),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

alter table public.checklist_progress enable row level security;

revoke all on table public.checklist_progress from anon;
grant select, insert, update, delete on table public.checklist_progress to authenticated;

drop policy if exists "Users can read own checklist progress" on public.checklist_progress;
create policy "Users can read own checklist progress"
  on public.checklist_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own checklist progress" on public.checklist_progress;
create policy "Users can insert own checklist progress"
  on public.checklist_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own checklist progress" on public.checklist_progress;
create policy "Users can update own checklist progress"
  on public.checklist_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own checklist progress" on public.checklist_progress;
create policy "Users can delete own checklist progress"
  on public.checklist_progress for delete
  to authenticated
  using ((select auth.uid()) = user_id);
