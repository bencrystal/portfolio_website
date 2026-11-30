-- Inkdrop kinds (book / article / sheet / other) and sheet-music rendering.
-- Run once in the Supabase SQL editor (keychain-scribe project).
alter table inkdrop_items
  add column if not exists kind text not null default 'article',
  add column if not exists fit text,
  add column if not exists pages integer,
  add column if not exists source_name text;

alter table inkdrop_items
  drop constraint if exists inkdrop_items_kind_check;
alter table inkdrop_items
  add constraint inkdrop_items_kind_check check (kind in ('book', 'article', 'sheet', 'other'));

-- Rollback:
-- alter table inkdrop_items drop column kind, drop column fit, drop column pages, drop column source_name;
