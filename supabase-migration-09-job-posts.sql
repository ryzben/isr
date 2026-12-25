-- Migration 09: job posts. Free for schools, checked by an admin before they show.
-- Undo: supabase-migration-09-rollback.sql
create table public.job_posts (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  school_id    text not null references public.schools(id) on update cascade on delete cascade,
  title        text not null check (char_length(btrim(title)) between 3 and 120),
  category     text not null check (category in ('Teaching','Quran and Islamic studies','Arabic','Leadership','Support staff')),
  hours        text not null check (hours in ('Full-time','Part-time')),
  pay          text check (char_length(pay) <= 80),
  description  text not null check (char_length(btrim(description)) between 30 and 4000),
  apply_to     text not null check (char_length(apply_to) <= 300
                 and (apply_to ~* '^https?://[^\s"<>]+$' or apply_to ~* '^[^\s@"<>?&]+@[^\s@"<>?&]+\.[a-z]{2,}$')),
  closes_on    date not null default (current_date + 60),
  poster_name  text not null check (char_length(btrim(poster_name)) between 2 and 100),  -- private
  poster_email text not null check (char_length(poster_email) <= 200
                 and poster_email ~* '^[^\s@"<>?&]+@[^\s@"<>?&]+\.[a-z]{2,}$'),          -- private
  status       text not null default 'pending' check (status in ('pending','published','rejected','closed')),
  published_at timestamptz
);
create index job_posts_open_idx on public.job_posts (status, closes_on);
create index job_posts_school_idx on public.job_posts (school_id);

-- A new post is always pending and open for 60 days at most; floods are refused.
create or replace function public.job_posts_guard_insert() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.status := 'pending';
  new.published_at := null;
  new.created_at := now();
  if new.closes_on < current_date then
    raise exception 'The closing date is in the past.' using errcode = '22023';
  end if;
  new.closes_on := least(new.closes_on, current_date + 60);
  if (select count(*) from public.job_posts where school_id = new.school_id and status = 'pending') >= 10
     or (select count(*) from public.job_posts where created_at > now() - interval '1 day') >= 100 then
    raise exception 'Too many job posts are waiting for review.' using errcode = '54000';
  end if;
  return new;
end $$;
revoke all on function public.job_posts_guard_insert() from public, anon, authenticated;
create trigger job_posts_guard_insert before insert on public.job_posts
  for each row execute function public.job_posts_guard_insert();

alter table public.job_posts enable row level security;

-- Column rights: visitors can never read poster_name or poster_email.
revoke all on public.job_posts from anon, authenticated;
grant insert (school_id, title, category, hours, pay, description, apply_to, closes_on, poster_name, poster_email)
  on public.job_posts to anon, authenticated;
grant select (id, school_id, title, category, hours, pay, description, apply_to, closes_on, status, published_at)
  on public.job_posts to anon;
grant select, update on public.job_posts to authenticated;  -- rows limited to admins below

create policy "Anyone can send a job for review" on public.job_posts
  for insert to anon, authenticated with check (status = 'pending');
create policy "Open jobs are public" on public.job_posts
  for select to anon using (status = 'published' and closes_on >= current_date);
create policy "Admins can view all jobs" on public.job_posts
  for select to authenticated using (public.is_admin());
create policy "Admins can update jobs" on public.job_posts
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
