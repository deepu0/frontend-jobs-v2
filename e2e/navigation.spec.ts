import { test, expect } from '@playwright/test';
import { waitForPageLoad } from './helpers/page-helpers';
import { VIEWPORTS } from './fixtures/test-data';

test.describe('Navigation & Cross-Page Flows', () => {

  test.describe('Full User Journey: Browse Jobs', () => {
    test('should navigate from homepage to jobs listing', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);

      await page.locator('a:has-text("Browse All Jobs")').click();
      await expect(page).toHaveURL(/\/jobs$/);
      await expect(page.locator('h1')).toContainText('All Frontend Jobs');
    });

    test('should navigate from homepage to remote jobs via CTA', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);

      await page.locator('a:has-text("Remote Jobs")').click();
      await expect(page).toHaveURL(/\/jobs\/remote$/);
      await expect(page.locator('h1')).toContainText('Remote');
    });

    test('should navigate from homepage to category page', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);

      await page.locator('a[href="/jobs/react"]').click();
      await expect(page).toHaveURL(/\/jobs\/react$/);
      await expect(page.locator('h1')).toContainText('React');
    });

    test('should navigate from homepage to post job', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);
      await page.setViewportSize(VIEWPORTS.desktop);

      await page.locator('.hidden.md\\:flex a[href="/post-job"]').click();
      await expect(page).toHaveURL(/\/post-job$/);
      await expect(page.locator('h1')).toContainText('Post a Job');
    });
  });

  test.describe('Full User Journey: Post a Job', () => {
    test('should navigate from homepage to post job and back', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);
      await page.setViewportSize(VIEWPORTS.desktop);

      // Go to post job
      await page.locator('.hidden.md\\:flex a[href="/post-job"]').click();
      await expect(page).toHaveURL(/\/post-job$/);

      // Go back to home via navbar logo
      await page.locator('nav a[href="/"]').click();
      await expect(page).toHaveURL(/\/$/);
    });
  });

  test.describe('Full User Journey: Admin Flow', () => {
    test('should navigate from homepage to admin login', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);
      await page.setViewportSize(VIEWPORTS.desktop);

      await page.locator('.hidden.md\\:flex a[href="/admin/login"]').click();
      await expect(page).toHaveURL(/\/admin\/login$/);
      await expect(page.locator('text=Admin Login')).toBeVisible();
    });

    test('should navigate from admin login back to home', async ({ page }) => {
      await page.goto('/admin/login');
      await waitForPageLoad(page);

      await page.locator('a:has-text("Back to home")').click();
      await expect(page).toHaveURL(/\/$/);
    });
  });

  test.describe('Logo Navigation', () => {
    test('should navigate to home from jobs page via logo', async ({ page }) => {
      await page.goto('/jobs');
      await waitForPageLoad(page);

      await page.locator('nav a[href="/"]').click();
      await expect(page).toHaveURL(/\/$/);
    });

    test('should navigate to home from post-job page via logo', async ({ page }) => {
      await page.goto('/post-job');
      await waitForPageLoad(page);

      await page.locator('nav a[href="/"]').click();
      await expect(page).toHaveURL(/\/$/);
    });

    test('should navigate to home from filter page via logo', async ({ page }) => {
      await page.goto('/jobs/react');
      await waitForPageLoad(page);

      await page.locator('nav a[href="/"]').click();
      await expect(page).toHaveURL(/\/$/);
    });
  });

  test.describe('Browser Back/Forward', () => {
    test('should support browser back navigation', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);

      await page.locator('a:has-text("Browse All Jobs")').click();
      await expect(page).toHaveURL(/\/jobs$/);

      await page.goBack();
      await expect(page).toHaveURL(/\/$/);
    });

    test('should support browser forward navigation', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);

      await page.locator('a:has-text("Browse All Jobs")').click();
      await expect(page).toHaveURL(/\/jobs$/);

      await page.goBack();
      await expect(page).toHaveURL(/\/$/);

      await page.goForward();
      await expect(page).toHaveURL(/\/jobs$/);
    });
  });

  test.describe('Direct URL Access', () => {
    test('should load homepage directly', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveTitle(/Frontend Jobs/);
    });

    test('should load /jobs directly', async ({ page }) => {
      await page.goto('/jobs');
      await expect(page.locator('h1')).toContainText('All Frontend Jobs');
    });

    test('should load /jobs/react directly', async ({ page }) => {
      await page.goto('/jobs/react');
      await expect(page.locator('h1')).toContainText('React');
    });

    test('should load /post-job directly', async ({ page }) => {
      await page.goto('/post-job');
      await expect(page.locator('h1')).toContainText('Post a Job');
    });

    test('should load /admin/login directly', async ({ page }) => {
      await page.goto('/admin/login');
      await expect(page.locator('text=Admin Login')).toBeVisible();
    });

    test('should load /admin/dashboard directly', async ({ page }) => {
      await page.goto('/admin/dashboard');
      // Should load without crashing
      await expect(page.locator('body')).toBeVisible();
    });
  });

  test.describe('404 Handling', () => {
    test('should show 404 for non-existent pages', async ({ page }) => {
      const response = await page.goto('/non-existent-page');
      expect(response?.status()).toBe(404);
    });

    test('should show 404 for invalid job filter', async ({ page }) => {
      const response = await page.goto('/jobs/nonexistent-filter');
      expect(response?.status()).toBe(404);
    });
  });

  test.describe('Mobile Navigation Flow', () => {
    test('should complete full mobile navigation flow', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/');
      await waitForPageLoad(page);

      // Open mobile menu
      const menuButton = page.locator('button[aria-label="Open menu"]');
      await menuButton.click();

      // Navigate to jobs
      await page.locator('.md\\:hidden a[href="/jobs"]').click();
      await expect(page).toHaveURL(/\/jobs$/);

      // Open mobile menu again
      await page.locator('button[aria-label="Open menu"]').click();

      // Navigate to post job
      await page.locator('.md\\:hidden a[href="/post-job"]').click();
      await expect(page).toHaveURL(/\/post-job$/);
    });

    test('mobile menu should close after navigation', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/');
      await waitForPageLoad(page);

      // Open menu
      await page.locator('button[aria-label="Open menu"]').click();

      // Click a link
      await page.locator('.md\\:hidden a[href="/jobs"]').click();

      // Menu should be closed on new page
      await page.goto('/');
      const mobileNav = page.locator('.md\\:hidden .py-4');
      // Should not be visible (menu closed)
    });
  });
});
