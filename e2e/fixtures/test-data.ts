/**
 * Shared test data and constants for E2E tests
 */

export const TEST_JOB = {
  title: 'Senior Frontend Engineer',
  company: 'Test Corp',
  location: 'Bangalore',
  description: 'We are looking for a Senior Frontend Engineer to join our team and build amazing user experiences.',
  requirements: '3+ years React experience\nStrong TypeScript skills\nExperience with modern frontend tools',
  skills: 'React, TypeScript, JavaScript, CSS',
  salary: '₹15L - ₹25L',
  link: 'https://testcorp.com/careers/senior-frontend',
  submitter_email: 'recruiter@testcorp.com',
  submitter_name: 'Jane Doe',
};

export const VALID_FILTERS = [
  'react', 'vue', 'angular', 'javascript', 'typescript',
  'bangalore', 'mumbai', 'delhi', 'hyderabad',
  'remote', 'full-time', 'contract',
];

export const FILTER_TITLES: Record<string, string> = {
  react: 'React Developer Jobs in India',
  vue: 'Vue.js Developer Jobs in India',
  angular: 'Angular Developer Jobs in India',
  javascript: 'JavaScript Developer Jobs in India',
  typescript: 'TypeScript Developer Jobs in India',
  bangalore: 'Frontend Jobs in Bangalore',
  mumbai: 'Frontend Jobs in Mumbai',
  delhi: 'Frontend Jobs in Delhi NCR',
  hyderabad: 'Frontend Jobs in Hyderabad',
  remote: 'Remote Frontend Jobs India',
  'full-time': 'Full-Time Frontend Jobs',
  contract: 'Contract Frontend Jobs',
};

export const CATEGORY_LINKS = [
  { name: 'React', href: '/jobs/react' },
  { name: 'Vue.js', href: '/jobs/vue' },
  { name: 'Angular', href: '/jobs/angular' },
  { name: 'JavaScript', href: '/jobs/javascript' },
  { name: 'TypeScript', href: '/jobs/typescript' },
  { name: 'Remote', href: '/jobs/remote' },
  { name: 'Bangalore', href: '/jobs/bangalore' },
  { name: 'Mumbai', href: '/jobs/mumbai' },
];

export const TRUSTED_COMPANIES = ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Swiggy', 'Zerodha'];

export const FAQ_QUESTIONS = [
  'What types of frontend jobs are listed?',
  'Are these jobs remote or onsite?',
  'How often are jobs updated?',
  'Is it free to use?',
];

export const NAV_LINKS = [
  { label: 'All Jobs', href: '/jobs' },
  { label: 'Post Job', href: '/post-job' },
  { label: 'Admin', href: '/admin/login' },
];

export const VIEWPORTS = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1440, height: 900 },
};

export const ADMIN_CREDENTIALS = {
  email: 'admin@example.com',
  password: 'admin123',
};
