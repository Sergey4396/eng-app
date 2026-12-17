-- Профиль пользователя и счётчик заходов на сайт.

create table if not exists public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  visit_count integer not null default 0 check (visit_count >= 0),
  last_visit_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

revoke all on table public.profiles from anon;
grant select, insert, update on table public.profiles to authenticated;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Атомарно увеличивает счётчик заходов текущего пользователя и возвращает новое значение.
create or replace function public.register_visit()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  new_count integer;
begin
  if uid is null then
    raise exception 'register_visit: authentication required' using errcode = '28000';
  end if;

  insert into public.profiles (user_id, visit_count, last_visit_at)
  values (uid, 1, now())
  on conflict (user_id) do update
    set visit_count = public.profiles.visit_count + 1,
        last_visit_at = now()
  returning visit_count into new_count;

  return new_count;
end;
$$;

revoke all on function public.register_visit() from public, anon;
grant execute on function public.register_visit() to authenticated;
