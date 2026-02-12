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
    description: 'Looking for a creative coding enthusiast to build amazing user experiences. Work on cutting-edge banking tech.',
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
    description: 'Join our Growth Engineering team to build features that help millions of developers worldwide.',
    skills: ['react', 'javascript', 'nodejs'],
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
    description: 'Build and maintain frontend applications that serve millions of users daily.',
    skills: ['react', 'typescript', 'redux'],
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
    description: 'Build beautiful interfaces for millions of Indians. Focus on animations and pixel-perfect implementation.',
    skills: ['react', 'javascript', 'css', 'animation'],
    link: 'https://cred.club/jobs',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
  {
    title: 'Frontend Developer',
    company: 'Zerodha',
    location: 'Bangalore',
    description: 'Work on Kite, India\'s largest stock trading platform. Strong JavaScript skills needed.',
    skills: ['javascript', 'react', 'html', 'css'],
    link: 'https://zerodha.com/jobs',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
  {
    title: 'Staff Frontend Engineer',
    company: 'Swiggy',
    location: 'Bangalore / Hyderabad',
    description: 'Lead frontend architecture for Swiggy\'s consumer app. Scale systems serving millions of orders.',
    skills: ['react', 'typescript', 'system-design'],
    link: 'https://swiggy.com/jobs',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
  {
    title: 'Vue.js Developer',
    company: 'Freshworks',
    location: 'Chennai',
    description: 'Build Vue.js applications that help businesses communicate better with customers.',
    skills: ['vue', 'javascript', 'typescript'],
    link: 'https://freshworks.com/jobs',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
  {
    title: 'Angular Developer',
    company: 'Oracle',
    location: 'Hyderabad',
    description: 'Work on enterprise-level applications using Angular. Build scalable solutions for global clients.',
    skills: ['angular', 'typescript', 'rxjs'],
    link: 'https://oracle.com/jobs',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    status: 'published',
  },
];

async function addJobs() {
  console.log('Adding 8 dummy jobs...\n');
  
  for (const job of jobs) {
    const { error } = await supabase
      .from('jobs')
      .insert([{
        ...job,
        posted_at: new Date().toISOString(),
        published_at: new Date().toISOString(),
      }]);

    if (error) {
      console.log('❌', job.title, '-', error.message);
    } else {
      console.log('✅', job.title, 'at', job.company);
    }
  }
  
  console.log('\nDone!');
}

addJobs().catch(console.error);