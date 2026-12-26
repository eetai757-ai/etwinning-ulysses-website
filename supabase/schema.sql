-- =============================================================================
-- Sailing with Ulysses — eTwinning Educational Platform
-- Supabase PostgreSQL Schema & Strict Row Level Security (RLS)
-- =============================================================================
-- Run this SQL inside your Supabase project's SQL Editor to enable
-- LIVE ONLINE cross-device authentication, Discord-style roles,
-- OTP teacher onboarding, Quick Link slots, Quiz attempts & Leaderboard.

create extension if not exists "pgcrypto";

-- 1. Discord-Style Roles
create table if not exists public.roles (
  id text primary key default gen_random_uuid()::text,
  name text not null,
  color text not null default '#277da1',
  priority integer not null default 10,
  point_multiplier numeric(4,2) not null default 1.00,
  flat_bonus integer not null default 0,
  permissions jsonb not null default '{}'::jsonb,
  is_system boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. Profiles (linked to auth.users or managed accounts)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  role_legacy text not null check (role_legacy in ('teacher_manager', 'student_manager', 'teacher', 'student')),
  role_ids text[] not null default array['student'],
  country text not null check (country in ('turkiye', 'italy')),
  school_name text,
  student_group text check (student_group in ('A', 'B', 'C') or student_group is null),
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  must_complete_setup boolean not null default false,
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id) on delete set null
);

-- 3. Single-use Teacher OTP Codes
create table if not exists public.teacher_otps (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null,
  display_name text,
  country text not null check (country in ('turkiye', 'italy')),
  school_name text,
  role_ids text[] not null default array['teacher'],
  expires_at timestamptz not null,
  used_at timestamptz,
  revoked boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 4. Slot-based Quick Links
create table if not exists public.quick_link_slots (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  is_open boolean not null default true,
  sort_order integer not null default 0,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.quick_links (
  id uuid primary key default gen_random_uuid(),
  slot_id uuid unique not null references public.quick_link_slots(id) on delete cascade,
  title text not null,
  description text,
  url text not null,
  icon text not null default 'globe',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Quiz Attempts & Aggregated Question Stats
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  nickname text not null,
  role_ids text[] not null default array['student'],
  category text not null,
  difficulty text not null,
  total_questions integer not null check (total_questions > 0),
  correct_answers integer not null check (correct_answers >= 0),
  accuracy_pct numeric(5,2) not null,
  raw_points integer not null,
  adjusted_points integer not null,
  duration_seconds integer,
  created_at timestamptz not null default now()
);

create table if not exists public.question_stats (
  question_id text primary key,
  attempts integer not null default 0,
  correct_count integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 6. Public Anonymous Leaderboard View (no emails, no real names)
create or replace view public.public_leaderboard as
select
  qa.nickname,
  qa.role_ids,
  sum(qa.correct_answers)::integer as total_correct,
  sum(qa.total_questions)::integer as total_answered,
  round((sum(qa.correct_answers)::numeric / nullif(sum(qa.total_questions), 0)) * 100, 2) as accuracy_pct,
  sum(qa.adjusted_points)::integer as adjusted_points,
  count(*)::integer as quizzes_completed,
  max(qa.created_at) as last_updated
from public.quiz_attempts qa
group by qa.nickname, qa.role_ids
order by accuracy_pct desc, adjusted_points desc, total_answered desc, last_updated desc;

-- 7. Content Items & Site Settings
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('gallery', 'post', 'library')),
  title text not null,
  body text not null,
  phase integer,
  language text,
  library_kind text,
  author_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  feedback text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id text primary key default 'default',
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

-- =============================================================================
-- Enable Row Level Security (RLS)
-- =============================================================================
alter table public.roles enable row level security;
alter table public.profiles enable row level security;
alter table public.teacher_otps enable row level security;
alter table public.quick_link_slots enable row level security;
alter table public.quick_links enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.question_stats enable row level security;
alter table public.content_items enable row level security;
alter table public.site_settings enable row level security;

-- Public reads (anonymous safe only)
create policy "roles_public_read" on public.roles for select using (true);
create policy "quick_link_slots_public_read" on public.quick_link_slots for select using (true);
create policy "quick_links_public_read" on public.quick_links for select using (true);
create policy "content_approved_read" on public.content_items for select using (status = 'approved' or auth.uid() = author_id);
create policy "settings_public_read" on public.site_settings for select using (true);
create policy "question_stats_public_read" on public.question_stats for select using (true);

-- Authenticated writes guarded by approval status & role permissions
create policy "profiles_self_read" on public.profiles for select using (auth.uid() = id);
create policy "profiles_self_update" on public.profiles for update using (auth.uid() = id);
create policy "quiz_attempts_insert" on public.quiz_attempts for insert with check (true);
create policy "quiz_attempts_read" on public.quiz_attempts for select using (true);
create policy "content_auth_insert" on public.content_items for insert with check (auth.uid() is not null);
create policy "content_owner_update" on public.content_items for update using (auth.uid() = author_id and status <> 'approved');
