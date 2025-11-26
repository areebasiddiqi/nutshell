-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create Enum Types
create type user_role as enum ('viewer', 'adviser', 'programmer');
create type intensity_level as enum ('light', 'moderate', 'heavy');

-- Create Profiles Table
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  role user_role default 'viewer',
  full_name text,
  avatar_url text,
  created_at timestamptz default now()
);

-- Create Films Table
create table films (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  healing_theme text,
  healing_effect text,
  applicable_theory text,
  cognitive_principle text,
  intensity intensity_level default 'moderate',
  condition_tags text[],
  streaming_links jsonb, -- e.g. {"netflix": "url", "hulu": "url"}
  created_at timestamptz default now()
);

-- Create Bookings Table
create table bookings (
  id uuid default uuid_generate_v4() primary key,
  viewer_id uuid references profiles(id),
  adviser_id uuid references profiles(id),
  film_id uuid references films(id),
  scheduled_at timestamptz not null,
  status text default 'pending', -- pending, confirmed, completed, cancelled
  created_at timestamptz default now()
);

-- Set up Row Level Security (RLS)
alter table profiles enable row level security;
alter table films enable row level security;
alter table bookings enable row level security;

-- Policies (Simple for now)
create policy "Public profiles are viewable by everyone." on profiles for select using (true);
create policy "Users can insert their own profile." on profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile." on profiles for update using (auth.uid() = id);

create policy "Films are viewable by everyone." on films for select using (true);

create policy "Users can view their own bookings." on bookings for select using (auth.uid() = viewer_id or auth.uid() = adviser_id);
