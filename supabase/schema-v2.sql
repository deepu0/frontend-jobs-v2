-- Database Schema Updates for Job Posting System
-- Run this in Supabase SQL Editor

-- 1. Update existing jobs table with new fields
ALTER TABLE jobs 
ADD COLUMN IF NOT EXISTS submitter_email TEXT,
ADD COLUMN IF NOT EXISTS submitter_type TEXT CHECK (submitter_type IN ('recruiter', 'company', 'user', 'admin')),
ADD COLUMN IF NOT EXISTS submission_method TEXT CHECK (submission_method IN ('url_scrape', 'manual', 'scraper')),
ADD COLUMN IF NOT EXISTS source_url TEXT,
ADD COLUMN IF NOT EXISTS review_notes TEXT,
ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'free' CHECK (payment_status IN ('free', 'paid', 'pending')),
ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMP DEFAULT NOW(),
ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMP;

-- 2. Create submitters table
CREATE TABLE IF NOT EXISTS submitters (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  company TEXT,
  type TEXT CHECK (type IN ('individual', 'company', 'agency')) DEFAULT 'individual',
  is_verified BOOLEAN DEFAULT false,
  total_submissions INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 3. Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_jobs_submitter_email ON jobs(submitter_email);
CREATE INDEX IF NOT EXISTS idx_jobs_submission_method ON jobs(submission_method);
CREATE INDEX IF NOT EXISTS idx_jobs_is_featured ON jobs(is_featured) WHERE is_featured = true;

-- 4. Update RLS policies for public job submission
-- Allow anyone to submit jobs (insert only)
CREATE POLICY IF NOT EXISTS "Anyone can submit jobs" ON jobs
  FOR INSERT WITH CHECK (true);

-- 5. Verify schema
SELECT 
  column_name, 
  data_type,
  is_nullable
FROM information_schema.columns 
WHERE table_name = 'jobs' 
ORDER BY ordinal_position;