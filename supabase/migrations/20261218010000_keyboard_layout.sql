-- Выбранная пользователем раскладка клавиатуры тренажёра:
-- 'us' — американская, 'en' — английская.
-- NULL означает «пользователь ещё не выбирал» — тогда используется значение
-- из localStorage (или 'us' по умолчанию).
alter table public.profiles
  add column if not exists keyboard_layout text
  check (keyboard_layout is null or keyboard_layout in ('us', 'en'));
