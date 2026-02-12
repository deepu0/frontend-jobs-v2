/**
 * Seed jobs manually for demo
 */

const { createClient } = require('@supabase/supabase-js');

// Use environment variables or update these to your new project credentials
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://uahkqkxdyfuckiqpssyt.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

const jobs = [
  {
    title: 'Senior Frontend Engineer',
    company: 'Zeta',
    location: 'Bangalore',
    department: 'Engineering',
    about_role: 'Looking for a creative coding enthusiast to build amazing user experiences. You will be the driving force behind our digital dreams, shaping captivating user experiences across platforms.',
    requirements: ['3+ years React experience', 'Strong TypeScript skills', 'HTML, CSS expertise', 'Experience with modern frontend tools'],
    responsibilities: ['Build UI components', 'Code reviews', 'Mentor junior developers', 'Collaborate with design team'],
    benefits: ['Health insurance', 'Remote work options', 'Learning budget', 'Flexible hours'],
    skills: ['react', 'typescript', 'javascript', 'html', 'css', 'tailwind'],
    link: 'https://jobs.lever.co/zeta/09f1dbe8-c23c-46d7-aa71-28efd5b69a15',
    job_type: 'full_time',
    is_remote: true,
    source: 'lever',
    ats: 'lever',
    seo_title: 'Senior Frontend Engineer at Zeta - Bangalore',
    meta_description: 'Zeta is hiring Senior Frontend Engineer in Bangalore. 3+ years React experience required.',
    slug: 'zeta-senior-frontend-engineer',
    json_ld: '{}',
    status: 'published',
    word_count: 120,
    has_salary: false,
    has_description: true,
  },
  {
    title: 'Frontend Software Engineer, Growth Engineering',
    company: 'Postman',
    location: 'Bangalore / Remote',
    department: 'Engineering',
    about_role: 'Join our Growth Engineering team to build features that help millions of developers worldwide. You will work on high-impact projects that drive user acquisition and engagement.',
    requirements: ['2+ years of frontend development', 'Experience with React', 'Strong JavaScript fundamentals', 'Understanding of web performance'],
    responsibilities: ['Build growth experiments', 'Optimize user onboarding', 'A/B testing implementation', 'Analytics integration'],
    benefits: ['Competitive salary', 'Stock options', 'Health & wellness', 'Remote-first culture'],
    skills: ['react', 'javascript', 'html', 'css', 'nodejs', 'git'],
    link: 'https://job-boards.greenhouse.io/postman/jobs/7359054003',
    job_type: 'full_time',
    is_remote: true,
    source: 'greenhouse',
    ats: 'greenhouse',
    seo_title: 'Frontend Software Engineer at Postman - Bangalore',
    meta_description: 'Postman is hiring Frontend Software Engineer for Growth Engineering team.',
    slug: 'postman-frontend-software-engineer',
    json_ld: '{}',
    status: 'published',
    word_count: 150,
    has_salary: false,
    has_description: true,
  },
  {
    title: 'React Developer',
    company: 'Razorpay',
    location: 'Bangalore',
    department: 'Product',
    about_role: 'We are looking for a React Developer to join our product team. You will build and maintain frontend applications that serve millions of users.',
    requirements: ['Strong React skills', 'TypeScript experience', 'State management (Redux/MobX)', 'REST API integration'],
    responsibilities: ['Develop React applications', 'Write clean, maintainable code', 'Optimize performance', 'Collaborate with backend team'],
    benefits: ['ESOPs', 'Health insurance', 'Flexible work hours', 'Free meals'],
    skills: ['react', 'typescript', 'redux', 'javascript', 'css'],
    link: 'https://razorpay.com/jobs',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    ats: 'custom',
    seo_title: 'React Developer at Razorpay - Bangalore',
    meta_description: 'Razorpay is hiring React Developer in Bangalore.',
    slug: 'razorpay-react-developer',
    json_ld: '{}',
    status: 'published',
    word_count: 100,
    has_salary: false,
    has_description: true,
  },
  {
    title: 'Senior UI Engineer',
    company: 'CRED',
    location: 'Bangalore',
    department: 'Design Engineering',
    about_role: 'Join CRED to build beautiful, high-performance user interfaces. You will work on products that millions of Indians use daily.',
    requirements: ['4+ years frontend experience', 'Expert in React', 'Strong CSS skills', 'Animation experience'],
    responsibilities: ['Build pixel-perfect UIs', 'Implement animations', 'Optimize for performance', 'Collaborate with designers'],
    benefits: ['High growth environment', 'Latest tech stack', 'Creative freedom', 'Competitive compensation'],
    skills: ['react', 'javascript', 'css', 'animation', 'typescript'],
    link: 'https://careers.cred.club/',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    ats: 'custom',
    seo_title: 'Senior UI Engineer at CRED - Bangalore',
    meta_description: 'CRED is hiring Senior UI Engineer. Build beautiful interfaces for millions of users.',
    slug: 'cred-senior-ui-engineer',
    json_ld: '{}',
    status: 'published',
    word_count: 110,
    has_salary: false,
    has_description: true,
  },
  {
    title: 'Frontend Developer',
    company: 'Zerodha',
    location: 'Bangalore',
    department: 'Technology',
    about_role: 'Work on Kite, India\'s largest stock trading platform. Build features that help millions of Indians invest in the stock market.',
    requirements: ['Strong JavaScript skills', 'React experience', 'Understanding of web security', 'Performance optimization'],
    responsibilities: ['Build trading platform features', 'Ensure security compliance', 'Optimize for low latency', 'Write technical documentation'],
    benefits: ['Flat hierarchy', 'Latest hardware', 'Health insurance', 'Employee first culture'],
    skills: ['javascript', 'react', 'html', 'css', 'web-security'],
    link: 'https://zerodha.com/careers',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    ats: 'custom',
    seo_title: 'Frontend Developer at Zerodha - Bangalore',
    meta_description: 'Zerodha is hiring Frontend Developer to work on Kite trading platform.',
    slug: 'zerodha-frontend-developer',
    json_ld: '{}',
    status: 'published',
    word_count: 130,
    has_salary: false,
    has_description: true,
  },
  {
    title: 'Staff Frontend Engineer',
    company: 'Swiggy',
    location: 'Bangalore / Hyderabad',
    department: 'Engineering',
    about_role: 'Lead frontend architecture for Swiggy\'s consumer app. Scale systems that serve millions of orders daily.',
    requirements: ['7+ years frontend experience', 'Expert in React ecosystem', 'System design skills', 'Team leadership'],
    responsibilities: ['Architect frontend systems', 'Lead technical decisions', 'Mentor team members', 'Drive engineering excellence'],
    benefits: ['Leadership role', 'High impact', 'Stock options', 'Growth opportunities'],
    skills: ['react', 'javascript', 'typescript', 'system-design', 'leadership'],
    link: 'https://www.swiggy.com/careers',
    job_type: 'full_time',
    is_remote: false,
    source: 'custom',
    ats: 'custom',
    seo_title: 'Staff Frontend Engineer at Swiggy',
    meta_description: 'Swiggy is hiring Staff Frontend Engineer to lead consumer app architecture.',
    slug: 'swiggy-staff-frontend-engineer',
    json_ld: '{}',
    status: 'published',
    word_count: 140,
    has_salary: false,
    has_description: true,
  },
];

async function seedJobs() {
  console.log('Cleaning up existing jobs...\n');
  await supabase.from('jobs').delete().neq('id', '00000000-0000-0000-0000-000000000000');

  console.log('\nAdding rich demo jobs...\n');

  for (const job of jobs) {
    const { data, error } = await supabase
      .from('jobs')
      .insert([{
        ...job,
        posted_at: new Date().toISOString(),
        scraped_at: new Date().toISOString(),
        published_at: new Date().toISOString(),
        // Add new schema fields
        submitter_email: 'admin@frontendjunction.com',
        submitter_type: 'admin',
        submission_method: 'manual',
        submitted_at: new Date().toISOString(),
        is_featured: false,
        payment_status: 'free',
      }])
      .select();

    if (error) {
      console.error(`❌ Error adding ${job.title}:`, error.message);
    } else {
      console.log(`✅ Added: ${job.title} at ${job.company}`);
    }
  }

  console.log('\n🎉 Done! Seeding complete.');
}

seedJobs().catch(console.error);