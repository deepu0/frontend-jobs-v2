import { test, expect } from '@playwright/test';
import { waitForPageLoad, assertNavbarVisible } from './helpers/page-helpers';
import { VALID_FILTERS, FILTER_TITLES } from './fixtures/test-data';

test.describe('Filtered Jobs Pages (/jobs/[filter])', () => {

  test.describe('Valid Filter Pages', () => {
    for (const filter of VALID_FILTERS) {
      test.describe(`/jobs/${filter}`, () => {
        test(`should load the ${filter} filter page`, async ({ page }) => {
          await page.goto(`/jobs/${filter}`);
          await waitForPageLoad(page);
          await expect(page.locator('h1')).toContainText(FILTER_TITLES[filter]);
        });

        test(`should display position count for ${filter}`, async ({ page }) => {
          await page.goto(`/jobs/${filter}`);
          await waitForPageLoad(page);
          await expect(page.locator('text=/\\d+ position/')).toBeVisible();
        });

        test(`should display filter tags on ${filter} page`, async ({ page }) => {
          await page.goto(`/jobs/${filter}`);
          await waitForPageLoad(page);
          // Should show filter tag links
          const filterTags = page.locator('a.rounded-full');
          expect(await filterTags.count()).toBeGreaterThan(0);
        });

        test(`should highlight active filter tag on ${filter} page`, async ({ page }) => {
          await page.goto(`/jobs/${filter}`);
          await waitForPageLoad(page);
          // Active filter should have primary background
          const activeTag = page.locator('a.rounded-full.bg-primary');
          await expect(activeTag).toBeVisible();
          const text = await activeTag.textContent();
          expect(text?.toLowerCase().replace(' ', '-')).toBe(filter);
        });

        test(`should have navbar on ${filter} page`, async ({ page }) => {
          await page.goto(`/jobs/${filter}`);
          await waitForPageLoad(page);
          await assertNavbarVisible(page);
        });
      });
    }
  });

  test.describe('Filter Navigation', () => {
    test('should navigate between filter pages via filter tags', async ({ page }) => {
      await page.goto('/jobs/react');
      await waitForPageLoad(page);

      // Click on a different filter tag
      const vueTag = page.locator('a.rounded-full:has-text("vue")');
      if (await vueTag.isVisible()) {
        await vueTag.click();
        await expect(page).toHaveURL(/\/jobs\/vue/);
        await expect(page.locator('h1')).toContainText('Vue');
      }
    });

    test('should show "View all jobs" link in empty state', async ({ page }) => {
      await page.goto('/jobs/contract');
      await waitForPageLoad(page);

      const jobCards = page.locator('.job-card');
      if (await jobCards.count() === 0) {
        const viewAllLink = page.locator('a:has-text("View all jobs")');
        await expect(viewAllLink).toBeVisible();
        await expect(viewAllLink).toHaveAttribute('href', '/jobs');
      }
    });
  });

  test.describe('Job Cards on Filter Pages', () => {
    test('should display job cards or empty state', async ({ page }) => {
      await page.goto('/jobs/react');
      await waitForPageLoad(page);

      const jobCards = page.locator('.job-card');
      const emptyState = page.locator('text=No jobs found');

      const hasCards = await jobCards.count() > 0;
      const hasEmptyState = await emptyState.isVisible().catch(() => false);
      expect(hasCards || hasEmptyState).toBeTruthy();
    });

    test('job cards should have Apply buttons', async ({ page }) => {
      await page.goto('/jobs/react');
      await waitForPageLoad(page);

      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        const applyBtn = jobCards.first().locator('a:has-text("Apply")');
        await expect(applyBtn).toBeVisible();
        await expect(applyBtn).toHaveAttribute('target', '_blank');
      }
    });

    test('remote filter should show remote badge on cards', async ({ page }) => {
      await page.goto('/jobs/remote');
      await waitForPageLoad(page);

      const jobCards = page.locator('.job-card');
      if (await jobCards.count() > 0) {
        // Remote jobs should have the Remote badge
        const remoteBadge = jobCards.first().locator('text=Remote');
        await expect(remoteBadge).toBeVisible();
      }
    });
  });

  test.describe('Invalid Filter (404)', () => {
    test('should return 404 for invalid filter', async ({ page }) => {
      const response = await page.goto('/jobs/invalid-filter-xyz');
      // Next.js notFound() returns 404
      expect(response?.status()).toBe(404);
    });

    test('should return 404 for numeric filter', async ({ page }) => {
      const response = await page.goto('/jobs/12345');
      expect(response?.status()).toBe(404);
    });
  });

  test.describe('SEO for Filter Pages', () => {
    test('should have correct title for react filter', async ({ page }) => {
      await page.goto('/jobs/react');
      await waitForPageLoad(page);
      await expect(page).toHaveTitle(/React Developer Jobs/);
    });

    test('should have correct title for remote filter', async ({ page }) => {
      await page.goto('/jobs/remote');
      await waitForPageLoad(page);
      await expect(page).toHaveTitle(/Remote Frontend Jobs/);
    });

    test('should have meta description for filter pages', async ({ page }) => {
      await page.goto('/jobs/bangalore');
      await waitForPageLoad(page);
      const content = await page.locator('meta[name="description"]').getAttribute('content');
      expect(content).toBeTruthy();
      expect(content?.toLowerCase()).toContain('bangalore');
    });

    test('should have canonical URL for filter pages', async ({ page }) => {
      await page.goto('/jobs/react');
      await waitForPageLoad(page);
      const canonical = page.locator('link[rel="canonical"]');
      const href = await canonical.getAttribute('href');
      expect(href).toContain('/jobs/react');
    });

    test('should have OG tags for filter pages', async ({ page }) => {
      await page.goto('/jobs/react');
      await waitForPageLoad(page);
      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
      expect(ogTitle).toContain('React');
    });
  });
});
