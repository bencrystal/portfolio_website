-- Scribe weekly planner (added 2026-11-30).
-- Run once in the Supabase SQL editor for the keychain-scribe project.
-- Three tables, no changes to todos or buckets. Full rollback is at the bottom.

create table if not exists planner_goals (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  bucket_id uuid references buckets(id) on delete set null,
  position double precision not null default extract(epoch from now()),
  created_at timestamptz not null default now(),
  archived_at timestamptz
);

-- One row per (day, slot). A slot is either a link to a todo or free text.
create table if not exists planner_slots (
  id uuid primary key default gen_random_uuid(),
  day date not null,
  slot text not null check (slot in ('morning', 'afternoon')),
  todo_id uuid references todos(id) on delete cascade,
  text text,
  done boolean not null default false,
  source text not null default 'manual' check (source in ('manual', 'ai', 'carry')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (day, slot)
);
create index if not exists planner_slots_day_idx on planner_slots (day);

-- AI drafts waiting for approval. payload: { start, days, slots: [...], suggestions: [...] }.
create table if not exists planner_drafts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  start_day date not null,
  payload jsonb not null,
  status text not null default 'pending' check (status in ('pending', 'applied', 'discarded')),
  resolved_at timestamptz
);

-- The API connects with the Supabase service key; the new tables need the
-- same privileges the existing scribe tables have.
grant all on table planner_goals, planner_slots, planner_drafts to service_role, authenticated, anon;

-- Rollback (removes the planner entirely, nothing else is touched):
-- drop table if exists planner_drafts;
-- drop table if exists planner_slots;
-- drop table if exists planner_goals;
