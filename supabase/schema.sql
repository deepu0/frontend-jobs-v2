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
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'published', 'rejected')),
  posted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  scraped_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

-- Public can only see published jobs
CREATE POLICY "Public can view published jobs" ON jobs
  FOR SELECT USING (status = 'published');

-- Admin can do everything
CREATE POLICY "Admin full access" ON jobs
  FOR ALL USING (auth.role() = 'authenticated');

-- Create indexes
CREATE INDEX idx_jobs_status ON jobs(status);
CREATE INDEX idx_jobs_company ON jobs(company);
CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_published_at ON jobs(published_at DESC);