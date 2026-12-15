-- Vriksha Mithra: admin area, board profiles, meeting minutes and website forms.
-- Apply once to the organisation's Supabase project (SQL editor or `supabase db push`).
-- Nothing here holds data; it only creates tables, storage buckets and access rules.

-- ---------------------------------------------------------------------------
-- Admins: accounts allowed to manage the site. Add rows by hand (see README).
-- ---------------------------------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Admins can see the admin list; changes are made in the Supabase dashboard only.
create policy "admins read admin list" on public.admins
  for select to authenticated using (public.is_admin());

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Board members: public can read published profiles, admins manage all.
-- ---------------------------------------------------------------------------
create table if not exists public.board_members (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  role text not null default '' check (char_length(role) <= 120),
  bio text not null default '' check (char_length(bio) <= 2000),
  photo_path text,
  sort_order integer not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.board_members enable row level security;
create trigger board_members_updated_at before update on public.board_members
  for each row execute function public.set_updated_at();

create policy "public reads published board" on public.board_members
  for select to anon, authenticated using (published or public.is_admin());
create policy "admins add board" on public.board_members
  for insert to authenticated with check (public.is_admin());
create policy "admins edit board" on public.board_members
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins remove board" on public.board_members
  for delete to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Meeting minutes: admins only, for now.
-- ---------------------------------------------------------------------------
create table if not exists public.meeting_minutes (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  meeting_date date not null,
  attendees text not null default '',
  notes text not null default '',
  file_path text,
  file_name text,
  created_by uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.meeting_minutes enable row level security;
create trigger meeting_minutes_updated_at before update on public.meeting_minutes
  for each row execute function public.set_updated_at();

create policy "admins read minutes" on public.meeting_minutes
  for select to authenticated using (public.is_admin());
create policy "admins add minutes" on public.meeting_minutes
  for insert to authenticated with check (public.is_admin());
create policy "admins edit minutes" on public.meeting_minutes
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins remove minutes" on public.meeting_minutes
  for delete to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Website forms: anyone can send, only admins can read.
-- ---------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) <= 200),
  phone text check (char_length(phone) <= 40),
  subject text not null check (char_length(subject) <= 200),
  message text not null check (char_length(message) <= 4000),
  consent boolean not null check (consent),
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
create policy "anyone sends contact" on public.contact_messages
  for insert to anon, authenticated with check (consent);
create policy "admins read contact" on public.contact_messages
  for select to authenticated using (public.is_admin());

create table if not exists public.volunteer_signups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) <= 200),
  phone text not null check (char_length(phone) <= 40),
  city text not null check (char_length(city) <= 120),
  interests text[] not null default '{}',
  availability text not null check (char_length(availability) <= 120),
  message text check (char_length(message) <= 2000),
  consent boolean not null check (consent),
  consent_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
alter table public.volunteer_signups enable row level security;
create policy "anyone signs up" on public.volunteer_signups
  for insert to anon, authenticated with check (consent);
create policy "admins read signups" on public.volunteer_signups
  for select to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------------
-- Storage: board photos are public to view; minutes files are private.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('board-photos', 'board-photos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('meeting-minutes', 'meeting-minutes', false, 20971520, null)
on conflict (id) do nothing;

create policy "admins upload board photos" on storage.objects
  for insert to authenticated with check (bucket_id = 'board-photos' and public.is_admin());
create policy "admins change board photos" on storage.objects
  for update to authenticated using (bucket_id = 'board-photos' and public.is_admin());
create policy "admins delete board photos" on storage.objects
  for delete to authenticated using (bucket_id = 'board-photos' and public.is_admin());

create policy "admins read minutes files" on storage.objects
  for select to authenticated using (bucket_id = 'meeting-minutes' and public.is_admin());
create policy "admins upload minutes files" on storage.objects
  for insert to authenticated with check (bucket_id = 'meeting-minutes' and public.is_admin());
create policy "admins delete minutes files" on storage.objects
  for delete to authenticated using (bucket_id = 'meeting-minutes' and public.is_admin());
