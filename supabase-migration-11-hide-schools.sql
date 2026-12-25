-- Migration 11: schools with status 'rejected' are hidden from visitors.
-- Admins still see them. To show a school again: set its status back to 'pending'.
alter policy "Schools are viewable by everyone" on public.schools
  using (status is distinct from 'rejected' or public.is_admin());
