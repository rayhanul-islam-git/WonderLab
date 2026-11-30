-- ============================================================================
-- WonderLab PostgreSQL Schema & Row-Level Security (Supabase Ready)
-- Compliant with PRD Section 11 (Database Design) & Section 15 (Child Privacy)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Parent Accounts (strictly separate from child learning profiles)
CREATE TABLE IF NOT EXISTS public.parents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  display_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Child Profiles (minimal PII — no public usernames, no location)
CREATE TABLE IF NOT EXISTS public.child_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES public.parents(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  age_group TEXT NOT NULL CHECK (age_group IN ('explorer', 'junior')),
  avatar_id TEXT NOT NULL DEFAULT 'astronaut',
  xp INTEGER NOT NULL DEFAULT 0 CHECK (xp >= 0),
  learning_minutes INTEGER NOT NULL DEFAULT 0 CHECK (learning_minutes >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Laboratories Catalog
CREATE TABLE IF NOT EXISTS public.labs (
  id TEXT PRIMARY KEY,
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  category TEXT NOT NULL,
  minimum_age INTEGER NOT NULL DEFAULT 6,
  maximum_age INTEGER NOT NULL DEFAULT 12,
  is_published BOOLEAN NOT NULL DEFAULT TRUE
);

-- 4. Experiments Config (Content-Driven)
CREATE TABLE IF NOT EXISTS public.experiments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_id TEXT NOT NULL REFERENCES public.labs(id) ON DELETE CASCADE,
  title JSONB NOT NULL,
  experiment_type TEXT NOT NULL,
  config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  difficulty INTEGER NOT NULL DEFAULT 1,
  version INTEGER NOT NULL DEFAULT 1
);

-- 5. Experiment Attempts (with idempotency key for offline-first sync)
CREATE TABLE IF NOT EXISTS public.experiment_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sync_event_id UUID UNIQUE,
  child_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  lab_id TEXT NOT NULL REFERENCES public.labs(id),
  attempt_number INTEGER NOT NULL DEFAULT 1,
  hypothesis TEXT,
  input_parameters JSONB NOT NULL DEFAULT '{}'::jsonb,
  result_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- 6. Missions & Mission Progress
CREATE TABLE IF NOT EXISTS public.missions (
  id TEXT PRIMARY KEY,
  lab_id TEXT,
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  required_actions JSONB NOT NULL DEFAULT '{}'::jsonb,
  reward_xp INTEGER NOT NULL DEFAULT 50
);

CREATE TABLE IF NOT EXISTS public.mission_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  mission_id TEXT NOT NULL REFERENCES public.missions(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  completion_percentage REAL NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (child_id, mission_id)
);

-- 7. Achievements & Badges
CREATE TABLE IF NOT EXISTS public.achievements (
  id TEXT PRIMARY KEY,
  title JSONB NOT NULL,
  description JSONB NOT NULL,
  badge_image TEXT NOT NULL,
  required_condition JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS public.child_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (child_id, achievement_id)
);

-- 8. Science Journal Entries
CREATE TABLE IF NOT EXISTS public.journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sync_event_id UUID UNIQUE,
  child_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  lab_id TEXT NOT NULL REFERENCES public.labs(id),
  hypothesis TEXT,
  what_i_did TEXT,
  observation TEXT NOT NULL,
  conclusion TEXT,
  is_real_lab BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Real-World Activities & Parent Safety Approvals
CREATE TABLE IF NOT EXISTS public.real_world_approvals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_id UUID NOT NULL REFERENCES public.child_profiles(id) ON DELETE CASCADE,
  lab_id TEXT NOT NULL REFERENCES public.labs(id),
  approved_by_parent_id UUID NOT NULL REFERENCES public.parents(id),
  approved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE (child_id, lab_id)
);

-- ============================================================================
-- Row-Level Security (RLS) Policies — Strict Child Privacy Protection
-- ============================================================================

ALTER TABLE public.parents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiment_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mission_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.child_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.real_world_approvals ENABLE ROW LEVEL SECURITY;

-- Parents can only read/update their own account
CREATE POLICY "parents_self_access" ON public.parents
  FOR ALL USING (auth.uid() = auth_user_id);

-- Parents can only access their own children's profiles
CREATE POLICY "parent_child_profiles_access" ON public.child_profiles
  FOR ALL USING (
    parent_id IN (SELECT id FROM public.parents WHERE auth_user_id = auth.uid())
  );

-- Helper check for child-owned tables
CREATE POLICY "parent_experiment_attempts_access" ON public.experiment_attempts
  FOR ALL USING (
    child_id IN (
      SELECT cp.id FROM public.child_profiles cp
      JOIN public.parents p ON p.id = cp.parent_id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "parent_mission_progress_access" ON public.mission_progress
  FOR ALL USING (
    child_id IN (
      SELECT cp.id FROM public.child_profiles cp
      JOIN public.parents p ON p.id = cp.parent_id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "parent_child_achievements_access" ON public.child_achievements
  FOR ALL USING (
    child_id IN (
      SELECT cp.id FROM public.child_profiles cp
      JOIN public.parents p ON p.id = cp.parent_id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "parent_journal_entries_access" ON public.journal_entries
  FOR ALL USING (
    child_id IN (
      SELECT cp.id FROM public.child_profiles cp
      JOIN public.parents p ON p.id = cp.parent_id
      WHERE p.auth_user_id = auth.uid()
    )
  );

CREATE POLICY "parent_real_world_approvals_access" ON public.real_world_approvals
  FOR ALL USING (
    approved_by_parent_id IN (SELECT id FROM public.parents WHERE auth_user_id = auth.uid())
  );

-- Seed the 3 MVP Laboratories
INSERT INTO public.labs (id, title, description, category, minimum_age, maximum_age) VALUES
  ('water-cycle', '{"en":"Water Cycle Laboratory","bn":"পানি চক্র ল্যাবরেটরি"}', '{"en":"Explore evaporation, condensation, precipitation, and collection.","bn":"বাষ্পীভবন, ঘনীভবন, বৃষ্টিপাত এবং পানি সংগ্রহ আবিষ্কার করো।"}', 'Water Science', 6, 12),
  ('volcano', '{"en":"Volcano Laboratory","bn":"আগ্নেয়গিরি ল্যাবরেটরি"}', '{"en":"Explore gas formation, foaming reactions, and eruption geometry.","bn":"গ্যাস তৈরি, ফেনা প্রসারণ এবং অগ্ন্যুৎপাতের গঠন পরীক্ষা করো।"}', 'Earth Science', 6, 12),
  ('plant-growth', '{"en":"Plant Growth Laboratory","bn":"উদ্ভিদ বৃদ্ধি ল্যাবরেটরি"}', '{"en":"Explore seed germination, roots, stems, leaves, water, light, and soil.","bn":"বীজ অঙ্কুরোদগম, শিকড়, কাণ্ড, পাতা, পানি, আলো ও মাটির ভূমিকা জানো।"}', 'Plant Biology', 6, 12)
ON CONFLICT (id) DO NOTHING;
