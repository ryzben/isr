-- Migration 10: jobs that we list from a school's own public careers page (not sent by the school).
-- Undo: alter table public.job_posts drop constraint job_posts_source_has_date, drop column source_url, drop column checked_on;
alter table public.job_posts
  add column source_url text check (source_url ~* '^https://[^\s"<>]+$' and char_length(source_url) <= 300),
  add column checked_on date,
  alter column hours drop not null,
  add constraint job_posts_source_has_date check ((source_url is null) = (checked_on is null));
grant select (source_url, checked_on) on public.job_posts to anon;
-- Visitors cannot set source_url or checked_on: the insert grant in migration 09 does not include them.
