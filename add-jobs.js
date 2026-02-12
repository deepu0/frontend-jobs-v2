const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://zhzhqdljwzviqfwvekbe.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpoemhxZGxqd3p2aXFmd3Zla2JlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDc3OTM1MywiZXhwIjoyMDg2MzU1MzUzfQ.HgjSH1Bu_xgD4fQrbZtjf7LWJPApSR8471GCZD4am6Q'
);

const jobs = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Zeta',
    location: 'Bangalore',
    description: 'Looking for a creative coding enthusiast to build amazing user experiences.\n\nRequirements:\n• 3+ years React experience\n• Strong TypeScript skills\n• HTML, CSS expertise',
    skills: ['react', 'typescript', 'javascript', 'html', 'css'],
    link: 'https://jobs.lever.co/zeta/09f1dbe8-c23c-46d7-aa71-28efd5b69a15',
    job_type: 'full_time',
    is_remote: true,
    source: 'lever',
    status: 'published',
  },
  {
    title: 'Frontend Software Engineer',
    company: 'Postman',
    location: 'Bangalore / Remote',
    description: 'Join our Growth Engineering team to build features that help millions of developers.\n\nRequirements:\n• 2+ years frontend development\n• React experience\n• JavaScript fundamentals',
    skills: ['react', 'javascript', 'html', 'css', 'nodejs'],
    link: 'https://job-boards.greenhouse.io/postman/jobs/7359054003',
    job_type: 'full_time',
    is_remote: true,
    source: 'greenhouse',
    status: 'published',
  },
  {
    title: 'React Developer',
    company: 'Razorpay',
    location: 'Bangalore',
    description: 'Build applications that serve millions of users.\n\nRequirements:\n• Strong React skills\n• TypeScript experience\n• REST API integration',
    skills: ['react', 'typescript', 'redux', 'javascript'],
    link: 'https://razorpay.com/jobs',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
  {
    title: 'Senior UI Engineer',
    company: 'CRED',
    location: 'Bangalore',
    description: 'Build beautiful interfaces for millions of Indians.\n\nRequirements:\n• 4+ years frontend\n• Expert in React\n• Strong CSS skills',
    skills: ['react', 'javascript', 'css', 'animation'],
    link: 'https://careers.cred.club/',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
  {
    title: 'Frontend Developer',
    company: 'Zerodha',
    location: 'Bangalore',
    description: 'Work on Kite trading platform.\n\nRequirements:\n• JavaScript skills\n• React experience\n• Performance optimization',
    skills: ['javascript', 'react', 'html', 'css'],
    link: 'https://zerodha.com/careers',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
  {
    title: 'Staff Frontend Engineer',
    company: 'Swiggy',
    location: 'Bangalore',
    description: 'Lead frontend architecture.\n\nRequirements:\n• 7+ years experience\n• React ecosystem expert\n• System design skills',
    skills: ['react', 'javascript', 'typescript', 'system-design'],
    link: 'https://www.swiggy.com/careers',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
];

async function addJobs() {
  console.log('Adding 6 jobs...\n');
  
  for (const job of jobs) {
    const { data, error } = await supabase
      .from('jobs')
      .insert([{
        ...job,
        posted_at: new Date().toISOString(),
        scraped_at: new Date().toISOString(),
        published_at: new Date().toISOString(),
      }]);

    if (error) {
      console.log('❌ ' + job.title + ': ' + error.message);
    } else {
      console.log('✅ ' + job.title + ' at ' + job.company);
    }
  }
  
  console.log('\nDone!');
}

addJobs();