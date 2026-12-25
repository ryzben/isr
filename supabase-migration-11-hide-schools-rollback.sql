-- Undo migration 11: every school is visible again.
alter policy "Schools are viewable by everyone" on public.schools using (true);
