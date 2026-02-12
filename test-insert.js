// Try direct insert - will fail if table doesn't exist
const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const jobs = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Zeta',
    location: 'Bangalore',
    description: 'Looking for a creative coding enthusiast to build amazing user experiences.',
    skills: ['react', 'typescript', 'javascript'],
    link: 'https://jobs.lever.co/zeta',
    job_type: 'full_time',
    is_remote: true,
    source: 'lever',
    status: 'published',
  },
  {
    title: 'Frontend Software Engineer',
    company: 'Postman',
    location: 'Bangalore / Remote',
    description: 'Join our Growth Engineering team.',
    skills: ['react', 'javascript'],
    link: 'https://postman.com/jobs',
    job_type: 'full_time',
    is_remote: true,
    source: 'greenhouse',
    status: 'published',
  },
  {
    title: 'React Developer',
    company: 'Razorpay',
    location: 'Bangalore',
    description: 'Build applications that serve millions.',
    skills: ['react', 'typescript'],
    link: 'https://razorpay.com',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
];

async function addJobs() {
  console.log('Adding jobs...\n');

  for (const job of jobs) {
    const { data, error } = await supabase
      .from('jobs')
      .insert([{
        ...job,
        posted_at: new Date().toISOString(),
        published_at: new Date().toISOString(),
      }])
      .select();

    if (error) {
      console.log('Error:', error.message);
    } else {
      console.log('✅ Added:', data[0].title);
    }
  }
}

addJobs();