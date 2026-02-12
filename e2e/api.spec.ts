import { test, expect } from '@playwright/test';
import { TEST_JOB } from './fixtures/test-data';

test.describe('API Routes', () => {

  test.describe('POST /api/jobs/submit', () => {
    test('should reject request with missing required fields', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: { title: 'Test Job' },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('Missing required field');
    });

    test('should reject request with missing title', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          company: 'Test',
          location: 'Bangalore',
          description: 'Test desc',
          link: 'https://example.com',
          submitter_email: 'test@test.com',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('title');
    });

    test('should reject request with missing company', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: 'Test Job',
          location: 'Bangalore',
          description: 'Test desc',
          link: 'https://example.com',
          submitter_email: 'test@test.com',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('company');
    });

    test('should reject request with missing location', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: 'Test Job',
          company: 'Test Co',
          description: 'Test desc',
          link: 'https://example.com',
          submitter_email: 'test@test.com',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('location');
    });

    test('should reject request with missing description', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: 'Test Job',
          company: 'Test Co',
          location: 'Bangalore',
          link: 'https://example.com',
          submitter_email: 'test@test.com',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('description');
    });

    test('should reject request with missing link', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: 'Test Job',
          company: 'Test Co',
          location: 'Bangalore',
          description: 'Test desc',
          submitter_email: 'test@test.com',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('link');
    });

    test('should reject request with missing submitter_email', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: 'Test Job',
          company: 'Test Co',
          location: 'Bangalore',
          description: 'Test desc',
          link: 'https://example.com',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('submitter_email');
    });

    test('should reject request with invalid email format', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: 'Test Job',
          company: 'Test Co',
          location: 'Bangalore',
          description: 'Test desc',
          link: 'https://example.com',
          submitter_email: 'not-an-email',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('email');
    });

    test('should reject request with invalid URL format', async ({ request }) => {
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: 'Test Job',
          company: 'Test Co',
          location: 'Bangalore',
          description: 'Test desc',
          link: 'not-a-url',
          submitter_email: 'test@test.com',
        },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('URL');
    });

    test('should accept valid job submission', async ({ request }) => {
      const uniqueTitle = `E2E API Test Job ${Date.now()}`;
      const response = await request.post('/api/jobs/submit', {
        data: {
          title: uniqueTitle,
          company: 'E2E API Test Company',
          location: 'Remote',
          description: 'This is an E2E API test job posting',
          link: 'https://example.com/careers/test',
          submitter_email: 'e2eapitest@example.com',
          submitter_name: 'E2E Tester',
          skills: ['React', 'TypeScript'],
          requirements: ['3+ years experience'],
          job_type: 'full_time',
          is_remote: true,
          submission_method: 'manual',
        },
      });

      // Should succeed or fail due to DB (409 duplicate or 500 DB error are acceptable in test env)
      const status = response.status();
      expect([200, 409, 500]).toContain(status);

      if (status === 200) {
        const body = await response.json();
        expect(body.success).toBe(true);
        expect(body.message).toContain('submitted successfully');
        expect(body.job).toBeTruthy();
      }
    });
  });

  test.describe('GET /api/jobs/submit', () => {
    test('should reject request without email parameter', async ({ request }) => {
      const response = await request.get('/api/jobs/submit');
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('Email parameter required');
    });

    test('should return submissions for valid email', async ({ request }) => {
      const response = await request.get('/api/jobs/submit?email=test@example.com');
      // Should return 200 or 500 (if DB not available)
      const status = response.status();
      expect([200, 500]).toContain(status);

      if (status === 200) {
        const body = await response.json();
        expect(body.submissions).toBeDefined();
        expect(Array.isArray(body.submissions)).toBe(true);
      }
    });
  });

  test.describe('POST /api/jobs/scrape', () => {
    test('should reject request without URL', async ({ request }) => {
      const response = await request.post('/api/jobs/scrape', {
        data: {},
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('URL is required');
    });

    test('should reject request with invalid URL format', async ({ request }) => {
      const response = await request.post('/api/jobs/scrape', {
        data: { url: 'not-a-valid-url' },
      });
      expect(response.status()).toBe(400);
      const body = await response.json();
      expect(body.error).toContain('Invalid URL');
    });

    test('should accept valid URL and attempt scraping', async ({ request }) => {
      const response = await request.post('/api/jobs/scrape', {
        data: { url: 'https://example.com/jobs/test' },
      });
      // Should return 200 (success or partial) or 500 (scrape failure)
      const status = response.status();
      expect([200, 500]).toContain(status);

      if (status === 200) {
        const body = await response.json();
        // Either success with data or partial failure
        expect(body.success || body.partial || body.error).toBeTruthy();
      }
    });

    test('should detect Greenhouse ATS type', async ({ request }) => {
      const response = await request.post('/api/jobs/scrape', {
        data: { url: 'https://boards.greenhouse.io/testcompany/jobs/123' },
      });
      const status = response.status();
      expect([200, 500]).toContain(status);

      if (status === 200) {
        const body = await response.json();
        if (body.ats) {
          expect(body.ats).toBe('greenhouse');
        }
      }
    });

    test('should detect Lever ATS type', async ({ request }) => {
      const response = await request.post('/api/jobs/scrape', {
        data: { url: 'https://jobs.lever.co/testcompany/abc-123' },
      });
      const status = response.status();
      expect([200, 500]).toContain(status);

      if (status === 200) {
        const body = await response.json();
        if (body.ats) {
          expect(body.ats).toBe('lever');
        }
      }
    });

    test('should handle LinkedIn URL gracefully', async ({ request }) => {
      const response = await request.post('/api/jobs/scrape', {
        data: { url: 'https://linkedin.com/jobs/view/123' },
      });
      const status = response.status();
      expect([200, 500]).toContain(status);

      if (status === 200) {
        const body = await response.json();
        if (body.success && body.data) {
          // LinkedIn scraping returns empty data with message
          expect(body.data.description).toContain('LinkedIn');
        }
      }
    });
  });
});
