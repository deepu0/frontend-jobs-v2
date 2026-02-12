import { test, expect } from '@playwright/test';
import { waitForPageLoad, assertNavbarVisible, assertJobCardStructure } from './helpers/page-helpers';
import { VIEWPORTS } from './fixtures/test-data';

test.describe('Jobs Listing Page (/jobs)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/jobs');
    await waitForPageLoad(page);
  });

  test.describe('Page Structure', () => {
    test('should display page heading "All Frontend Jobs"', async ({ page }) => {
      await expect(page.locator('h1')).toContainText('All Frontend Jobs');
    });

    test('should display navbar', async ({ page }) => {
      await assertNavbarVisible(page);
    });

    test('should display job count text', async ({ page }) => {
      await expect(page.locator('text=open positions at top product companies')).toBeVisible();
    });

    test('should have correct page title for SEO', async ({ page }) => {
      await expect(page).toHaveTitle(/All Frontend Jobs/);
    });
  });

  test.describe('Search Functionality', () => {
    test('should display search input', async ({ page }) => {
      const searchInput = page.locator('input[placeholder*="Search jobs"]');
      await expect(searchInput).toBeVisible();
    });

    test('search input should be focusable', async ({ page }) => {
      const searchInput = page.locator('input[placeholder*="Search jobs"]');
      await searchInput.click();
      await expect(searchInput).toBeFocused();
    });

    test('search input should accept text', async ({ page }) => {
      const searchInput = page.locator('input[placeholder*="Search jobs"]');
      await searchInput.fill('React Developer');
      await expect(searchInput).toHaveValue('React Developer');
    });
  });

  test.describe('Job Cards', () => {
    test('should display job cards or empty state', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      const emptyState = page.locator('text=No jobs found');

      // Either job cards or empty state should be visible
      const hasCards = await jobCards.count() > 0;
      const hasEmptyState = await emptyState.isVisible().catch(() => false);
      expect(hasCards || hasEmptyState).toBeTruthy();
    });

    test('job cards should display company initial avatar', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        const avatar = jobCards.first().locator('.w-10.h-10');
        await expect(avatar).toBeVisible();
      }
    });

    test('job cards should display job title', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        const title = jobCards.first().locator('h2');
        await expect(title).toBeVisible();
        const text = await title.textContent();
        expect(text?.length).toBeGreaterThan(0);
      }
    });

    test('job cards should display company name', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        const companyText = jobCards.first().locator('p.text-sm.text-muted-foreground').first();
        await expect(companyText).toBeVisible();
      }
    });

    test('job cards should display location', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        // Location is shown with MapPin icon
        const locationSpan = jobCards.first().locator('span:has(svg)').first();
        await expect(locationSpan).toBeVisible();
      }
    });

    test('job cards should display job type badge', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        const badge = jobCards.first().locator('.bg-secondary.rounded.text-xs');
        await expect(badge).toBeVisible();
      }
    });

    test('job cards should have Apply button with external link', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        const applyBtn = jobCards.first().locator('a:has-text("Apply")');
        await expect(applyBtn).toBeVisible();
        await expect(applyBtn).toHaveAttribute('target', '_blank');
        await expect(applyBtn).toHaveAttribute('rel', 'noopener noreferrer');
      }
    });

    test('Apply button should have valid href', async ({ page }) => {
      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        const applyBtn = jobCards.first().locator('a:has-text("Apply")');
        const href = await applyBtn.getAttribute('href');
        expect(href).toBeTruthy();
        expect(href).toMatch(/^https?:\/\//);
      }
    });
  });

  test.describe('Empty State', () => {
    test('empty state should show appropriate message when no jobs', async ({ page }) => {
      // Navigate to a filter that likely has no jobs
      await page.goto('/jobs');
      const emptyState = page.locator('text=No jobs found');
      const jobCards = page.locator('.job-card');

      if (await jobCards.count() === 0) {
        await expect(emptyState).toBeVisible();
        await expect(page.locator('text=Check back later')).toBeVisible();
      }
    });
  });

  test.describe('SEO', () => {
    test('should have meta description', async ({ page }) => {
      const content = await page.locator('meta[name="description"]').getAttribute('content');
      expect(content).toBeTruthy();
      expect(content).toContain('Frontend');
    });

    test('should have canonical URL for /jobs', async ({ page }) => {
      const canonical = page.locator('link[rel="canonical"]');
      const href = await canonical.getAttribute('href');
      expect(href).toContain('/jobs');
    });

    test('should have OG tags', async ({ page }) => {
      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
      expect(ogTitle).toBeTruthy();
    });
  });

  test.describe('Responsive Layout', () => {
    test('should render correctly on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await expect(page.locator('h1')).toBeVisible();
      const searchInput = page.locator('input[placeholder*="Search jobs"]');
      await expect(searchInput).toBeVisible();
    });

    test('should render correctly on tablet', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.tablet);
      await expect(page.locator('h1')).toBeVisible();
    });

    test('should render correctly on desktop', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      await expect(page.locator('h1')).toBeVisible();
    });
  });
});
