-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT,
  skills TEXT[],
  link TEXT NOT NULL,
  job_type TEXT DEFAULT 'full_time',
  is_remote BOOLEAN DEFAULT false,
  source TEXT,
  status TEXT DEFAULT 'pending',
  posted_at TIMESTAMP DEFAULT NOW(),
  published_at TIMESTAMP
);

-- Enable RLS
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Policy for public to view published jobs
CREATE POLICY "Public can view published jobs"
  ON jobs FOR SELECT
  USING (status = 'published');

-- Insert 6 demo jobs
INSERT INTO jobs (title, company, location, description, skills, link, job_type, is_remote, source, status, posted_at, published_at) VALUES
('Senior Frontend Engineer', 'Zeta', 'Bangalore', 'Looking for a creative coding enthusiast to build amazing user experiences. 3+ years React experience required.', ARRAY['react', 'typescript', 'javascript'], 'https://jobs.lever.co/zeta/example', 'full_time', true, 'lever', 'published', NOW(), NOW()),

('Frontend Software Engineer', 'Postman', 'Bangalore / Remote', 'Join our Growth Engineering team to build features that help millions of developers worldwide.', ARRAY['react', 'javascript', 'nodejs'], 'https://postman.com/jobs/example', 'full_time', true, 'greenhouse', 'published', NOW(), NOW()),

('React Developer', 'Razorpay', 'Bangalore', 'Build applications that serve millions of users. Strong React and TypeScript skills required.', ARRAY['react', 'typescript', 'redux'], 'https://razorpay.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Senior UI Engineer', 'CRED', 'Bangalore', 'Build beautiful interfaces for millions of Indians. 4+ years frontend experience required.', ARRAY['react', 'javascript', 'css'], 'https://cred.club/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Frontend Developer', 'Zerodha', 'Bangalore', 'Work on Kite trading platform. Strong JavaScript and React experience needed.', ARRAY['javascript', 'react', 'html'], 'https://zerodha.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW()),

('Staff Frontend Engineer', 'Swiggy', 'Bangalore', 'Lead frontend architecture for Swiggy consumer app. 7+ years experience required.', ARRAY['react', 'typescript', 'system-design'], 'https://swiggy.com/jobs/example', 'full_time', false, 'custom', 'published', NOW(), NOW());

-- Verify
SELECT 'Jobs added: ' || COUNT(*)::text as result FROM jobs;