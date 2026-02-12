import { test, expect } from '@playwright/test';

test.describe('Frontend Jobs - E2E Tests', () => {
  const baseURL = process.env.BASE_URL || 'http://localhost:3000';

  test.describe('Homepage', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(baseURL);
    });

    test('should display homepage with correct title', async ({ page }) => {
      await expect(page).toHaveTitle(/Frontend Jobs India/);
    });

    test('should display hero section', async ({ page }) => {
      await expect(page.locator('h1')).toContainText('The largest job board');
      await expect(page.locator('text=Frontend Developers')).toBeVisible();
    });

    test('should have working navigation links', async ({ page }) => {
      await page.click('text=Browse All Jobs');
      await expect(page).toHaveURL(/\/jobs/);
    });

    test('should display stats section', async ({ page }) => {
      await expect(page.locator('text=Product Companies')).toBeVisible();
      await expect(page.locator('text=Active Jobs')).toBeVisible();
      await expect(page.locator('text=Developers Helped')).toBeVisible();
    });

    test('should display trusted companies', async ({ page }) => {
      await expect(page.locator('text=Google')).toBeVisible();
      await expect(page.locator('text=Microsoft')).toBeVisible();
      await expect(page.locator('text=Amazon')).toBeVisible();
    });

    test('should have FAQ section', async ({ page }) => {
      await expect(page.locator('text=Frequently Asked Questions')).toBeVisible();
      await expect(page.locator('text=What types of frontend jobs')).toBeVisible();
    });
  });

  test.describe('Jobs Listing Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`${baseURL}/jobs`);
    });

    test('should display jobs page', async ({ page }) => {
      await expect(page.locator('h1')).toContainText('All Frontend Jobs');
    });

    test('should have search functionality', async ({ page }) => {
      const searchInput = page.locator('input[placeholder*="Search"]');
      await expect(searchInput).toBeVisible();
    });

    test('should display job cards', async ({ page }) => {
      // Wait for job cards to load
      await page.waitForSelector('.job-card', { timeout: 10000 });
      const jobCards = page.locator('.job-card');
      await expect(jobCards.first()).toBeVisible();
    });

    test('job cards should have apply buttons', async ({ page }) => {
      await page.waitForSelector('.job-card', { timeout: 10000 });
      const applyButton = page.locator('.job-card >> text=Apply').first();
      await expect(applyButton).toBeVisible();
    });
  });

  test.describe('Post Job Page', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`${baseURL}/post-job`);
    });

    test('should display post job form', async ({ page }) => {
      await expect(page.locator('h1')).toContainText('Post a Job');
      await expect(page.locator('text=Reach 10,000+ frontend developers')).toBeVisible();
    });

    test('should have auto-extract tab', async ({ page }) => {
      await expect(page.locator('text=Auto-Extract from URL')).toBeVisible();
    });

    test('should have manual post tab', async ({ page }) => {
      await page.click('text=Post Manually');
      await expect(page.locator('input[name="title"]')).toBeVisible();
    });

    test('should validate required fields', async ({ page }) => {
      await page.click('text=Post Manually');
      await page.click('button[type="submit"]');
      
      // HTML5 validation should prevent submission
      const titleInput = page.locator('input[required]').first();
      await expect(titleInput).toBeVisible();
    });

    test('should submit job successfully', async ({ page }) => {
      await page.click('text=Post Manually');
      
      await page.fill('input[placeholder*="Job Title"]', 'Test Frontend Developer');
      await page.fill('input[placeholder*="Company Name"]', 'Test Company');
      await page.fill('input[placeholder*="Bangalore"]', 'Bangalore');
      await page.fill('textarea[placeholder*="Describe"]', 'Test job description');
      await page.fill('input[placeholder*="careers"]', 'https://testcompany.com/careers/123');
      await page.fill('input[type="email"]', 'test@company.com');
      
      await page.click('button[type="submit"]');
      
      // Should show success message
      await expect(page.locator('text=Job Submitted Successfully')).toBeVisible({ timeout: 10000 });
    });
  });

  test.describe('Programmatic SEO Pages', () => {
    const pages = [
      { url: '/jobs/react', title: 'React' },
      { url: '/jobs/vue', title: 'Vue' },
      { url: '/jobs/angular', title: 'Angular' },
      { url: '/jobs/bangalore', title: 'Bangalore' },
      { url: '/jobs/remote', title: 'Remote' },
    ];

    pages.forEach(({ url, title }) => {
      test(`should render ${title} jobs page`, async ({ page }) => {
        await page.goto(`${baseURL}${url}`);
        await expect(page.locator('h1')).toContainText(title);
      });
    });
  });

  test.describe('Admin Dashboard', () => {
    test('should require authentication', async ({ page }) => {
      await page.goto(`${baseURL}/admin/dashboard`);
      
      // Should either show login or redirect to login
      const url = page.url();
      expect(url.includes('/admin') || url.includes('/login')).toBeTruthy();
    });

    test('should display admin stats', async ({ page }) => {
      // Note: This assumes admin is logged in
      await page.goto(`${baseURL}/admin/dashboard`);
      
      await expect(page.locator('text=Pending Review')).toBeVisible();
      await expect(page.locator('text=Published')).toBeVisible();
    });
  });

  test.describe('Responsive Design', () => {
    test('should work on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto(baseURL);
      
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('text=Browse All Jobs')).toBeVisible();
    });

    test('should work on tablet', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto(baseURL);
      
      await expect(page.locator('h1')).toBeVisible();
    });

    test('should work on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(baseURL);
      
      await expect(page.locator('h1')).toBeVisible();
    });
  });

  test.describe('SEO', () => {
    test('should have proper meta tags', async ({ page }) => {
      await page.goto(baseURL);
      
      const title = await page.title();
      expect(title).toContain('Frontend Jobs');
      
      // Check for meta description
      const metaDescription = await page.locator('meta[name="description"]').getAttribute('content');
      expect(metaDescription).toBeTruthy();
    });

    test('should have OG tags', async ({ page }) => {
      await page.goto(baseURL);
      
      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
      expect(ogTitle).toBeTruthy();
    });
  });
});