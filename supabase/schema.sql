-- ==========================================
-- 1. USERS TABLE (Profiles & Onboarding)
-- ==========================================
create table public.users (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  phone_number text,
  photo_url text,
  role text default 'user',
  profile_completed boolean default false,
  bio text,
  location text,
  skills text[],
  updated_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  last_login_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.users enable row level security;
create policy "Users can view their own profile" on users for select using (auth.uid() = id);
create policy "Users can update their own profile" on users for update using (auth.uid() = id);
create policy "Users can insert their own profile" on users for insert with check (auth.uid() = id);

-- ==========================================
-- 2. OPPORTUNITIES TABLE (Dashboard Listings)
-- ==========================================
create table public.opportunities (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  organization text not null,
  description text,
  location text,
  event_date timestamp with time zone,
  skills_required text[],
  match_score integer default 0, -- Used for mock initial calculations
  gradient_bg text default 'linear-gradient(135deg, #a8d8ea, #a8c5da)',
  icon text default '🤝',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.opportunities enable row level security;
-- Anyone can view public opportunities
create policy "Anyone can view opportunities" on opportunities for select using (true);
-- Authenticated users (or orgs) can create them
create policy "Authenticated users can create opportunities" on opportunities for insert with check (auth.role() = 'authenticated');

-- ==========================================
-- 3. APPLICATIONS TABLE (User <-> Opportunity Matches)
-- ==========================================
create table public.applications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  opportunity_id uuid references public.opportunities(id) on delete cascade not null,
  status text default 'applied', -- applied, accepted, completed
  applied_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(user_id, opportunity_id) -- A user can only apply once per opportunity
);

alter table public.applications enable row level security;
create policy "Users can view their own applications" on applications for select using (auth.uid() = user_id);
create policy "Users can insert their own applications" on applications for insert with check (auth.uid() = user_id);

-- ==========================================
-- 4. CALENDAR EVENTS TABLE (For the Calendar Page)
-- ==========================================
create table public.events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  title text not null,
  event_date timestamp with time zone not null,
  type text default 'volunteer_shift',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.events enable row level security;
create policy "Users can view their own calendar events" on events for select using (auth.uid() = user_id);
create policy "Users can modify their own calendar events" on events for all using (auth.uid() = user_id);

-- ==========================================
-- 5. MOCK DATA INJECTION
-- ==========================================
insert into public.opportunities (title, organization, skills_required, gradient_bg, icon, event_date)
values 
('Beach Cleanup Drive', 'Green Earth Foundation', ARRAY['Event Planning', 'Photography'], 'linear-gradient(135deg, #a8d8ea, #a8c5da)', '🏖️', now() + interval '5 days'),
('Code Mentorship Program', 'Code for Good', ARRAY['Web Development', 'Mentoring'], 'linear-gradient(135deg, #c5b8d8, #a898c4)', '💻', now() + interval '10 days'),
('Community Health Workshop', 'Health First', ARRAY['First Aid', 'Teaching'], 'linear-gradient(135deg, #e0b4b7, #d4989c)', '🏥', now() + interval '15 days');

-- ==========================================
-- 6. ADMIN RLS POLICIES (For Phase 4)
-- ==========================================
create policy "Admins can update opportunities" on opportunities for update using ((select role from users where id = auth.uid()) = 'admin');
create policy "Admins can delete opportunities" on opportunities for delete using ((select role from users where id = auth.uid()) = 'admin');

create policy "Admins can view all applications" on applications for select using ((select role from users where id = auth.uid()) = 'admin');
create policy "Admins can update all applications" on applications for update using ((select role from users where id = auth.uid()) = 'admin');

