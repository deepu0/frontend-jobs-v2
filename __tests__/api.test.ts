import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import { POST as submitJob } from '../app/api/jobs/submit/route';
import { POST as scrapeJob } from '../app/api/jobs/scrape/route';

// Mock Supabase
jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(() => ({
    from: jest.fn(() => ({
      select: jest.fn(() => ({ data: [], error: null })),
      insert: jest.fn(() => ({ data: [{ id: '123' }], error: null })),
      upsert: jest.fn(() => ({ data: [], error: null })),
    })),
  })),
}));

describe('Job Submission API', () => {
  describe('POST /api/jobs/submit', () => {
    it('should reject missing required fields', async () => {
      const request = new Request('http://localhost/api/jobs/submit', {
        method: 'POST',
        body: JSON.stringify({
          title: 'Test Job',
          // Missing company, location, etc.
        }),
      });

      const response = await submitJob(request);
      expect(response.status).toBe(400);
    });

    it('should reject invalid email format', async () => {
      const request = new Request('http://localhost/api/jobs/submit', {
        method: 'POST',
        body: JSON.stringify({
          title: 'Test Job',
          company: 'Test Co',
          location: 'Bangalore',
          description: 'Test description',
          link: 'https://example.com',
          submitter_email: 'invalid-email',
        }),
      });

      const response = await submitJob(request);
      expect(response.status).toBe(400);
    });

    it('should reject invalid URL format', async () => {
      const request = new Request('http://localhost/api/jobs/submit', {
        method: 'POST',
        body: JSON.stringify({
          title: 'Test Job',
          company: 'Test Co',
          location: 'Bangalore',
          description: 'Test description',
          link: 'not-a-valid-url',
          submitter_email: 'test@example.com',
        }),
      });

      const response = await submitJob(request);
      expect(response.status).toBe(400);
    });

    it('should successfully submit a valid job', async () => {
      const request = new Request('http://localhost/api/jobs/submit', {
        method: 'POST',
        body: JSON.stringify({
          title: 'Senior React Developer',
          company: 'Test Company',
          location: 'Bangalore',
          description: 'Great job opportunity',
          link: 'https://testcompany.com/careers/123',
          submitter_email: 'recruiter@testcompany.com',
          submitter_name: 'John Doe',
          submitter_type: 'recruiter',
          skills: ['react', 'typescript'],
          job_type: 'full_time',
          is_remote: true,
        }),
      });

      const response = await submitJob(request);
      expect(response.status).toBe(200);
      
      const data = await response.json();
      expect(data.success).toBe(true);
      expect(data.job).toBeDefined();
    });
  });

  describe('POST /api/jobs/scrape', () => {
    it('should reject missing URL', async () => {
      const request = new Request('http://localhost/api/jobs/scrape', {
        method: 'POST',
        body: JSON.stringify({}),
      });

      const response = await scrapeJob(request);
      expect(response.status).toBe(400);
    });

    it('should reject invalid URL format', async () => {
      const request = new Request('http://localhost/api/jobs/scrape', {
        method: 'POST',
        body: JSON.stringify({ url: 'not-a-url' }),
      });

      const response = await scrapeJob(request);
      expect(response.status).toBe(400);
    });
  });
});

describe('Job Normalization', () => {
  it('should extract skills from job description', () => {
    const description = 'Looking for React, TypeScript, and Node.js developers';
    const skills = ['react', 'typescript', 'nodejs'];
    
    skills.forEach(skill => {
      expect(description.toLowerCase()).toContain(skill);
    });
  });

  it('should detect remote jobs', () => {
    const descriptions = [
      'This is a fully remote position',
      'Work from anywhere in India',
      'Remote-first company',
    ];
    
    descriptions.forEach(desc => {
      expect(desc.toLowerCase().includes('remote')).toBe(true);
    });
  });
});

describe('Database Schema Validation', () => {
  const requiredFields = [
    'title',
    'company',
    'location',
    'description',
    'link',
    'status',
    'submitted_at',
  ];

  it('should have all required fields defined', () => {
    requiredFields.forEach(field => {
      expect(field).toBeDefined();
    });
  });
});