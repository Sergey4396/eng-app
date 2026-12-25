"use strict";

const { pool } = require("./db");

/**
 * Схема самодостаточна: приложение не зависит от Supabase и его таблиц.
 * Все запросы идут через API, поэтому RLS не нужен — доступ проверяется в API.
 */
const SCHEMA_SQL = `
create table if not exists users (
  id uuid primary key,
  email text not null,
  password_hash text not null,
  display_name text not null default 'Ученик'
    check (char_length(btrim(display_name)) between 1 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists users_email_lower_idx on users (lower(email));

create table if not exists sessions (
  token_hash text primary key,
  user_id uuid not null references users (id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists sessions_user_idx on sessions (user_id);
create index if not exists sessions_expires_idx on sessions (expires_at);

create table if not exists profiles (
  user_id uuid primary key references users (id) on delete cascade,
  visit_count integer not null default 0 check (visit_count >= 0),
  last_visit_at timestamptz,
  keyboard_layout text
    check (keyboard_layout is null or keyboard_layout in ('us', 'en')),
  created_at timestamptz not null default now()
);

create table if not exists checklist_progress (
  user_id uuid not null references users (id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 100),
  confidence smallint not null check (confidence in (1, 2, 3)),
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id)
);

create table if not exists learning_progress (
  user_id uuid not null references users (id) on delete cascade,
  item_id text not null check (char_length(item_id) between 1 and 100),
  step_id text not null check (char_length(step_id) between 1 and 100),
  done boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, item_id, step_id)
);
`;

async function ensureSchema() {
  await pool.query(SCHEMA_SQL);
}

module.exports = { ensureSchema };
