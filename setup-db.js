const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://zhzhqdljwzviqfwvekbe.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpoemhxZGxqd3p2aXFmd3Zla2JlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDc3OTM1MywiZXhwIjoyMDg2MzU1MzUzfQ.HgjSH1Bu_xgD4fQrbZtjf7LWJPApSR8471GCZD4am6Q',
  {
    db: { schema: 'public' }
  }
);

async function setup() {
  // Create table using raw SQL
  const { error: tableError } = await supabase.rpc('exec_sql', {
    sql: `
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
    `
  });

  if (tableError) {
    console.log('Table error:', tableError.message);
    
    // Try direct insert (table might already exist)
    await addJobs();
  } else {
    console.log('✅ Table created');
    await addJobs();
  }
}

async function addJobs() {
  const jobs = [
    {
      title: 'Senior Frontend Engineer',
      company: 'Zeta',
      location: 'Bangalore',
      description: 'Looking for a creative coding enthusiast to build amazing user experiences. 3+ years React experience required.',
      skills: ['react', 'typescript', 'javascript'],
      link: 'https://jobs.lever.co/zeta/example',
      job_type: 'full_time',
      is_remote: true,
      source: 'lever',
      status: 'published',
    },
    {
      title: 'Frontend Software Engineer',
      company: 'Postman',
      location: 'Bangalore / Remote',
      description: 'Join our Growth Engineering team to build features that help millions of developers worldwide.',
      skills: ['react', 'javascript', 'nodejs'],
      link: 'https://postman.com/jobs/example',
      job_type: 'full_time',
      is_remote: true,
      source: 'greenhouse',
      status: 'published',
    },
    {
      title: 'React Developer',
      company: 'Razorpay',
      location: 'Bangalore',
      description: 'Build applications that serve millions of users. Strong React and TypeScript skills required.',
      skills: ['react', 'typescript', 'redux'],
      link: 'https://razorpay.com/jobs/example',
      job_type: 'full_time',
      is_remote: false,
      source: 'custom',
      status: 'published',
    },
    {
      title: 'Senior UI Engineer',
      company: 'CRED',
      location: 'Bangalore',
      description: 'Build beautiful interfaces for millions of Indians. 4+ years frontend experience required.',
      skills: ['react', 'javascript', 'css'],
      link: 'https://cred.club/jobs/example',
      job_type: 'full_time',
      is_remote: false,
      source: 'custom',
      status: 'published',
    },
    {
      title: 'Frontend Developer',
      company: 'Zerodha',
      location: 'Bangalore',
      description: 'Work on Kite trading platform. Strong JavaScript and React experience needed.',
      skills: ['javascript', 'react', 'html'],
      link: 'https://zerodha.com/jobs/example',
      job_type: 'full_time',
      is_remote: false,
      source: 'custom',
      status: 'published',
    },
    {
      title: 'Staff Frontend Engineer',
      company: 'Swiggy',
      location: 'Bangalore',
      description: 'Lead frontend architecture for Swiggy consumer app. 7+ years experience required.',
      skills: ['react', 'typescript', 'system-design'],
      link: 'https://swiggy.com/jobs/example',
      job_type: 'full_time',
      is_remote: false,
      source: 'custom',
      status: 'published',
    },
  ];

  console.log('\nAdding 6 jobs...');
  
  for (const job of jobs) {
    const { error } = await supabase
      .from('jobs')
      .insert([{
        ...job,
        posted_at: new Date().toISOString(),
        published_at: new Date().toISOString(),
      }]);

    if (error) {
      console.log('❌ ' + job.title + ': ' + error.message);
    } else {
      console.log('✅ ' + job.title + ' at ' + job.company);
    }
  }
}

setup().catch(console.error);