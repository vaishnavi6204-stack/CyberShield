/*
# CyberShield Learning Platform - Initial Schema

## Overview
This migration creates the complete database schema for an authenticated cybersecurity learning platform with:
- User profiles linked to Supabase Auth
- Courses and modules structure
- Lesson progress tracking
- Quiz attempts with scoring
- Phishing demo attempts

## New Tables

### 1. profiles
- `id` (uuid, primary key, references auth.users)
- `email` (text, unique)
- `full_name` (text, optional)
- `avatar_url` (text, optional)
- `created_at` (timestamp)
- `updated_at` (timestamp)
Purpose: Extend Supabase auth.users with additional profile data

### 2. courses
- `id` (uuid, primary key)
- `title` (text, not null)
- `description` (text)
- `slug` (text, unique)
- `difficulty` (text)
- `created_at` (timestamp)
Purpose: Store course information (seeded with initial courses)

### 3. modules
- `id` (uuid, primary key)
- `course_id` (uuid, references courses)
- `title` (text, not null)
- `description` (text)
- `slug` (text, unique)
- `order_index` (integer)
- `lesson_id` (text, unique identifier for the lesson)
- `duration` (text)
- `created_at` (timestamp)
Purpose: Store module information within courses

### 4. lesson_progress
- `id` (uuid, primary key)
- `user_id` (uuid, references auth.users, defaults to auth.uid())
- `lesson_id` (text, not null)
- `completed` (boolean, default false)
- `quiz_score` (integer, nullable)
- `quiz_total` (integer, nullable)
- `quiz_passed` (boolean, default false)
- `completed_at` (timestamp, nullable)
- `created_at` (timestamp)
- `updated_at` (timestamp)
Purpose: Track user progress through lessons

### 5. quiz_attempts
- `id` (uuid, primary key)
- `user_id` (uuid, references auth.users, defaults to auth.uid())
- `lesson_id` (text, not null)
- `score` (integer)
- `total_questions` (integer)
- `percentage` (integer)
- `passed` (boolean)
- `answers` (jsonb, stores question responses)
- `attempt_number` (integer)
- `created_at` (timestamp)
Purpose: Store detailed quiz attempt history

### 6. phishing_demo_attempts
- `id` (uuid, primary key)
- `user_id` (uuid, references auth.users, defaults to auth.uid())
- `score` (integer)
- `total_scenarios` (integer)
- `percentage` (integer)
- `answers` (jsonb)
- `created_at` (timestamp)
Purpose: Track phishing detection practice results

## Security
- RLS enabled on all tables
- Owner-scoped policies for user data (lesson_progress, quiz_attempts, phishing_demo_attempts, profiles)
- Read-only access for courses and modules (reference data)
*/

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Courses table (reference data, read-only for users)
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  slug text UNIQUE NOT NULL,
  difficulty text DEFAULT 'Beginner',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Modules table (reference data, read-only for users)
CREATE TABLE IF NOT EXISTS modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id uuid REFERENCES courses(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  slug text UNIQUE NOT NULL,
  order_index integer DEFAULT 0,
  lesson_id text UNIQUE NOT NULL,
  duration text DEFAULT '10 min',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE modules ENABLE ROW LEVEL SECURITY;

-- Lesson progress table (user-specific data)
CREATE TABLE IF NOT EXISTS lesson_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id text NOT NULL,
  completed boolean DEFAULT false,
  quiz_score integer,
  quiz_total integer,
  quiz_passed boolean DEFAULT false,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, lesson_id)
);

ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;

-- Quiz attempts table (detailed history)
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id text NOT NULL,
  score integer NOT NULL,
  total_questions integer NOT NULL,
  percentage integer NOT NULL,
  passed boolean NOT NULL,
  answers jsonb DEFAULT '[]'::jsonb,
  attempt_number integer DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quiz_attempts ENABLE ROW LEVEL SECURITY;

-- Phishing demo attempts table
CREATE TABLE IF NOT EXISTS phishing_demo_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  score integer NOT NULL,
  total_scenarios integer NOT NULL,
  percentage integer NOT NULL,
  answers jsonb DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE phishing_demo_attempts ENABLE ROW LEVEL SECURITY;

-- ============================================
-- ROW LEVEL SECURITY POLICIES
-- ============================================

-- Profiles: Users can only access their own profile
DROP POLICY IF EXISTS "profiles_select_own" ON profiles;
CREATE POLICY "profiles_select_own" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_insert_own" ON profiles;
CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "profiles_update_own" ON profiles;
CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Courses: Read-only for all authenticated users
DROP POLICY IF EXISTS "courses_select_authenticated" ON courses;
CREATE POLICY "courses_select_authenticated" ON courses FOR SELECT
  TO authenticated USING (true);

-- Modules: Read-only for all authenticated users
DROP POLICY IF EXISTS "modules_select_authenticated" ON modules;
CREATE POLICY "modules_select_authenticated" ON modules FOR SELECT
  TO authenticated USING (true);

-- Lesson progress: Users can only access their own progress
DROP POLICY IF EXISTS "lesson_progress_select_own" ON lesson_progress;
CREATE POLICY "lesson_progress_select_own" ON lesson_progress FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "lesson_progress_insert_own" ON lesson_progress;
CREATE POLICY "lesson_progress_insert_own" ON lesson_progress FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "lesson_progress_update_own" ON lesson_progress;
CREATE POLICY "lesson_progress_update_own" ON lesson_progress FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Quiz attempts: Users can only access their own attempts
DROP POLICY IF EXISTS "quiz_attempts_select_own" ON quiz_attempts;
CREATE POLICY "quiz_attempts_select_own" ON quiz_attempts FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "quiz_attempts_insert_own" ON quiz_attempts;
CREATE POLICY "quiz_attempts_insert_own" ON quiz_attempts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- Phishing demo attempts: Users can only access their own attempts
DROP POLICY IF EXISTS "phishing_attempts_select_own" ON phishing_demo_attempts;
CREATE POLICY "phishing_attempts_select_own" ON phishing_demo_attempts FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "phishing_attempts_insert_own" ON phishing_demo_attempts;
CREATE POLICY "phishing_attempts_insert_own" ON phishing_demo_attempts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_id ON lesson_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_lesson_id ON lesson_progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_user_lesson ON lesson_progress(user_id, lesson_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_id ON quiz_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_lesson_id ON quiz_attempts(lesson_id);
CREATE INDEX IF NOT EXISTS idx_phishing_attempts_user_id ON phishing_demo_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_modules_course_id ON modules(course_id);

-- ============================================
-- SEED DATA FOR COURSES AND MODULES
-- ============================================

-- Insert default course
INSERT INTO courses (id, title, description, slug, difficulty)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Cybersecurity Fundamentals',
  'Learn the essential concepts of cybersecurity and protect yourself online.',
  'cybersecurity-fundamentals',
  'Beginner'
) ON CONFLICT (id) DO NOTHING;

-- Insert modules
INSERT INTO modules (id, course_id, title, description, slug, order_index, lesson_id, duration)
VALUES
  ('00000000-0000-0000-0000-000000000101', '00000000-0000-0000-0000-000000000001', 'Cybersecurity Basics', 'Learn the fundamental concepts of protecting your digital life.', 'cybersecurity-basics', 1, 'cybersecurity-basics', '8 min'),
  ('00000000-0000-0000-0000-000000000102', '00000000-0000-0000-0000-000000000001', 'Password Safety', 'Master password creation, management, and multi-factor authentication.', 'password-safety', 2, 'password-safety', '10 min'),
  ('00000000-0000-0000-0000-000000000103', '00000000-0000-0000-0000-000000000001', 'Phishing Awareness', 'Learn to identify phishing attacks and social engineering tactics.', 'phishing-awareness', 3, 'phishing-awareness', '10 min'),
  ('00000000-0000-0000-0000-000000000104', '00000000-0000-0000-0000-000000000001', 'Network Security', 'Understand how networks work and how to protect them.', 'network-security', 4, 'network-security', '12 min'),
  ('00000000-0000-0000-0000-000000000105', '00000000-0000-0000-0000-000000000001', 'Malware Protection', 'Learn about different types of malware and how to prevent infections.', 'malware-protection', 5, 'malware-protection', '10 min'),
  ('00000000-0000-0000-0000-000000000106', '00000000-0000-0000-0000-000000000001', 'Social Engineering', 'Understand manipulation tactics and how to resist them.', 'social-engineering', 6, 'social-engineering', '8 min'),
  ('00000000-0000-0000-0000-000000000107', '00000000-0000-0000-0000-000000000001', 'Secure Browsing', 'Learn safe practices for web browsing and online activities.', 'secure-browsing', 7, 'secure-browsing', '10 min'),
  ('00000000-0000-0000-0000-000000000108', '00000000-0000-0000-0000-000000000001', 'Data Privacy', 'Protect your personal information in the digital world.', 'data-privacy', 8, 'data-privacy', '12 min')
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- FUNCTIONS AND TRIGGERS
-- ============================================

-- Function to automatically create a profile when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function on user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for profiles
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- Trigger for lesson_progress
DROP TRIGGER IF EXISTS update_lesson_progress_updated_at ON lesson_progress;
CREATE TRIGGER update_lesson_progress_updated_at
  BEFORE UPDATE ON lesson_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
