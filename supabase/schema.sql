-- ContextAI Database Schema
-- Run this SQL in your Supabase SQL editor (Database > SQL Editor > New query)

-- Create the generations table
CREATE TABLE public.generations (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  context     TEXT NOT NULL,
  instruction TEXT NOT NULL,
  tone        TEXT NOT NULL,
  length      TEXT NOT NULL,
  output      TEXT NOT NULL,
  title       TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.generations ENABLE ROW LEVEL SECURITY;

-- Policy: users can only view their own generations
CREATE POLICY "Users can view own generations"
  ON public.generations
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: users can only insert their own generations
CREATE POLICY "Users can insert own generations"
  ON public.generations
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Policy: users can update their own generations (for edit mode)
CREATE POLICY "Users can update own generations"
  ON public.generations
  FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: users can delete their own generations
CREATE POLICY "Users can delete own generations"
  ON public.generations
  FOR DELETE
  USING (auth.uid() = user_id);

-- Index for fast queries per user, ordered by created_at
CREATE INDEX idx_generations_user_created
  ON public.generations (user_id, created_at DESC);
