-- AI Access Hub: secure registration table + owner-only read access
-- 1. Create a Supabase project.
-- 2. Create the owner account in Authentication > Users.
-- 3. Copy the owner's Auth user UUID and replace OWNER_AUTH_UUID below.
-- 4. Run this SQL in Supabase SQL Editor.
-- 5. Put only the Project URL and anon/public key into config.js.

create table if not exists public.visitors (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 1 and 80),
  gender text not null check (gender in ('Male', 'Female', 'Prefer not to say')),
  created_at timestamptz not null default now()
);

alter table public.visitors enable row level security;

-- Visitors can submit a registration, but anonymous users cannot read the table.
drop policy if exists "public can register" on public.visitors;
create policy "public can register"
on public.visitors
for insert
to anon
with check (
  char_length(trim(full_name)) between 1 and 80
  and gender in ('Male', 'Female', 'Prefer not to say')
);

-- Only the one configured owner Auth account can view registration rows.
-- Replace the UUID text below with the owner's Auth user ID.
drop policy if exists "owner can view registrations" on public.visitors;
create policy "owner can view registrations"
on public.visitors
for select
to authenticated
using (auth.uid() = 'OWNER_AUTH_UUID'::uuid);

grant insert on public.visitors to anon;
grant select on public.visitors to authenticated;

-- No public update or delete policy is created.
