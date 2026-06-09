# Supabase setup — Smiles Dental Clinic

The site reads/writes through Supabase. Do these 4 steps once per dental client
(each dentist = their own Supabase project so data stays separate).

## 1. Paste the anon key
`src/supabase/supabaseClient.js` already has the Project URL.
Dashboard → **Project Settings → API Keys → `anon public`** → paste over `YOUR_SUPABASE_ANON_KEY`.

## 2. Run this SQL
Dashboard → **SQL Editor → New query** → paste & Run:

```sql
-- ===== Tables =====
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  before_url text not null,
  after_url text not null,
  before_path text,
  after_path text,
  created_at timestamptz default now()
);

create table if not exists public.site_content (
  id text primary key,
  about jsonb,
  services jsonb,
  contact jsonb,
  updated_at timestamptz default now()
);
insert into public.site_content (id) values ('main')
  on conflict (id) do nothing;

-- ===== Row Level Security =====
alter table public.gallery enable row level security;
alter table public.site_content enable row level security;

-- Public can read
create policy "public read gallery" on public.gallery
  for select using (true);
create policy "public read content" on public.site_content
  for select using (true);

-- Only logged-in admin can write
create policy "auth write gallery" on public.gallery
  for all to authenticated using (true) with check (true);
create policy "auth write content" on public.site_content
  for all to authenticated using (true) with check (true);

-- ===== Realtime =====
alter publication supabase_realtime add table public.gallery;
alter publication supabase_realtime add table public.site_content;

-- ===== Storage bucket + policies =====
insert into storage.buckets (id, name, public)
  values ('gallery', 'gallery', true)
  on conflict (id) do nothing;

create policy "public read images" on storage.objects
  for select using (bucket_id = 'gallery');
create policy "auth upload images" on storage.objects
  for insert to authenticated with check (bucket_id = 'gallery');
create policy "auth update images" on storage.objects
  for update to authenticated using (bucket_id = 'gallery');
create policy "auth delete images" on storage.objects
  for delete to authenticated using (bucket_id = 'gallery');
```

## 3. Create the admin login
Dashboard → **Authentication → Users → Add user** → enter the dentist's email + a
password (tick "Auto Confirm User"). That's the login for `/admin`.

> Optional: Authentication → Providers → Email → turn **off** "Allow new sign-ups"
> so only you can create admin accounts.

## 4. Test
`npm start` → open `/admin` → log in → add a Before/After case and edit Site Content.
Changes appear on the live site instantly (realtime).
