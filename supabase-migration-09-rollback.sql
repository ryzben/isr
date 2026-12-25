-- Undo migration 09. This deletes every job post.
drop table if exists public.job_posts;
drop function if exists public.job_posts_guard_insert();
