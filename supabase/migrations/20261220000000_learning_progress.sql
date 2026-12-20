-- Прогресс по шагам учебных материалов (чек-лист «что сделать, чтобы выучить пункт»).
-- Одна строка = один выполненный шаг: item_id — пункт (например, alphabet-01), step_id — шаг (read, listen, …).
-- Служебный шаг step_id = '__skip' означает «не изучаю — уже знаю».

create table if not exists public.learning_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 100),
  step_id text not null check (char_length(step_id) between 1 and 100),
  done boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id, step_id)
);

alter table public.learning_progress enable row level security;

revoke all on table public.learning_progress from anon;
grant select, insert, update, delete on table public.learning_progress to authenticated;

drop policy if exists "Users can read own learning progress" on public.learning_progress;
create policy "Users can read own learning progress"
  on public.learning_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own learning progress" on public.learning_progress;
create policy "Users can insert own learning progress"
  on public.learning_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own learning progress" on public.learning_progress;
create policy "Users can update own learning progress"
  on public.learning_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete own learning progress" on public.learning_progress;
create policy "Users can delete own learning progress"
  on public.learning_progress for delete
  to authenticated
  using ((select auth.uid()) = user_id);
