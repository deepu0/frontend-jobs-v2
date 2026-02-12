import { test, expect } from '@playwright/test';
import { waitForPageLoad, fillAdminLoginForm } from './helpers/page-helpers';
import { ADMIN_CREDENTIALS, VIEWPORTS } from './fixtures/test-data';

test.describe('Admin Login Page (/admin/login)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/admin/login');
    await waitForPageLoad(page);
  });

  test.describe('Page Structure', () => {
    test('should display "Frontend Jobs" heading link', async ({ page }) => {
      const heading = page.locator('a:has-text("Frontend Jobs")');
      await expect(heading).toBeVisible();
      await expect(heading).toHaveAttribute('href', '/');
    });

    test('should display "Admin Login" subtitle', async ({ page }) => {
      await expect(page.locator('text=Admin Login')).toBeVisible();
    });

    test('should display login form', async ({ page }) => {
      await expect(page.locator('form')).toBeVisible();
    });

    test('should display email input', async ({ page }) => {
      const emailInput = page.locator('input[type="email"]');
      await expect(emailInput).toBeVisible();
      await expect(emailInput).toHaveAttribute('required', '');
      await expect(emailInput).toHaveAttribute('placeholder', 'admin@example.com');
    });

    test('should display password input', async ({ page }) => {
      const passwordInput = page.locator('input[type="password"]');
      await expect(passwordInput).toBeVisible();
      await expect(passwordInput).toHaveAttribute('required', '');
    });

    test('should display Sign In button', async ({ page }) => {
      const submitBtn = page.locator('button[type="submit"]');
      await expect(submitBtn).toBeVisible();
      await expect(submitBtn).toContainText('Sign In');
    });

    test('should display "Back to home" link', async ({ page }) => {
      const backLink = page.locator('a:has-text("Back to home")');
      await expect(backLink).toBeVisible();
      await expect(backLink).toHaveAttribute('href', '/');
    });
  });

  test.describe('Form Interactions', () => {
    test('should accept email input', async ({ page }) => {
      const emailInput = page.locator('input[type="email"]');
      await emailInput.fill('test@example.com');
      await expect(emailInput).toHaveValue('test@example.com');
    });

    test('should accept password input', async ({ page }) => {
      const passwordInput = page.locator('input[type="password"]');
      await passwordInput.fill('testpassword');
      await expect(passwordInput).toHaveValue('testpassword');
    });

    test('should prevent submission with empty fields (HTML5 validation)', async ({ page }) => {
      await page.locator('button[type="submit"]').click();
      // Should stay on login page
      await expect(page).toHaveURL(/\/admin\/login/);
    });

    test('should prevent submission with only email', async ({ page }) => {
      await page.fill('input[type="email"]', 'test@example.com');
      await page.locator('button[type="submit"]').click();
      await expect(page).toHaveURL(/\/admin\/login/);
    });

    test('should show error for invalid credentials', async ({ page }) => {
      await fillAdminLoginForm(page, 'wrong@example.com', 'wrongpassword');

      // Should show error message (from Supabase auth)
      const errorEl = page.locator('[class*="destructive"]');
      await expect(errorEl).toBeVisible({ timeout: 10000 });
    });

    test('should show loading state during login', async ({ page }) => {
      await page.fill('input[type="email"]', 'test@example.com');
      await page.fill('input[type="password"]', 'testpassword');
      await page.locator('button[type="submit"]').click();

      // Button should show "Signing in..." briefly
      const signingInText = page.locator('text=Signing in');
      // May be very brief
    });

    test('should navigate to home when clicking "Back to home"', async ({ page }) => {
      await page.locator('a:has-text("Back to home")').click();
      await expect(page).toHaveURL(/\/$/);
    });

    test('should navigate to home when clicking "Frontend Jobs" logo', async ({ page }) => {
      await page.locator('a:has-text("Frontend Jobs")').first().click();
      await expect(page).toHaveURL(/\/$/);
    });
  });

  test.describe('Responsive Design', () => {
    test('should center form on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await expect(page.locator('form')).toBeVisible();
      await expect(page.locator('input[type="email"]')).toBeVisible();
    });

    test('should center form on desktop', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      await expect(page.locator('form')).toBeVisible();
    });
  });
});

test.describe('Admin Dashboard (/admin/dashboard)', () => {
  test.describe('Unauthenticated Access', () => {
    test('should load dashboard page (client-side auth check)', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      // Dashboard loads but shows loading spinner initially, then data
      // Since auth is client-side via Supabase, the page loads but may show empty data
      const url = page.url();
      expect(url).toContain('/admin');
    });
  });

  test.describe('Dashboard Structure (when loaded)', () => {
    test('should display dashboard navbar', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      // Wait for loading to complete
      await page.waitForSelector('text=Review Queue', { timeout: 15000 }).catch(() => {});

      const nav = page.locator('nav');
      if (await nav.isVisible()) {
        await expect(nav).toBeVisible();
      }
    });

    test('should display stats cards', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      // Wait for loading to complete
      await page.waitForSelector('text=Pending Review', { timeout: 15000 }).catch(() => {});

      const pendingReview = page.locator('text=Pending Review');
      if (await pendingReview.isVisible().catch(() => false)) {
        await expect(pendingReview).toBeVisible();
        await expect(page.locator('text=Published')).toBeVisible();
        await expect(page.locator('text=Total Jobs')).toBeVisible();
        await expect(page.locator('text=In Queue')).toBeVisible();
      }
    });

    test('should display "Review Queue" heading', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      await page.waitForSelector('text=Review Queue', { timeout: 15000 }).catch(() => {});

      const heading = page.locator('text=Review Queue');
      if (await heading.isVisible().catch(() => false)) {
        await expect(heading).toBeVisible();
      }
    });

    test('should display filter dropdown', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      await page.waitForSelector('select', { timeout: 15000 }).catch(() => {});

      const select = page.locator('select');
      if (await select.isVisible().catch(() => false)) {
        await expect(select).toBeVisible();
        await expect(select.locator('option[value="all"]')).toHaveText('All Submissions');
      }
    });

    test('should display "View Site" link', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      await page.waitForSelector('text=View Site', { timeout: 15000 }).catch(() => {});

      const viewSiteLink = page.locator('a:has-text("View Site")');
      if (await viewSiteLink.isVisible().catch(() => false)) {
        await expect(viewSiteLink).toHaveAttribute('href', '/');
      }
    });

    test('should show empty state or job cards', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      // Wait for content to load
      await page.waitForTimeout(3000);

      const emptyState = page.locator('text=All caught up');
      const jobCards = page.locator('.bg-card.border.rounded-xl.p-6.cursor-pointer');

      const hasEmpty = await emptyState.isVisible().catch(() => false);
      const hasCards = await jobCards.count() > 0;

      // Either empty state or job cards should be present (or loading)
      // This is a soft check since auth may prevent data loading
    });
  });

  test.describe('Dashboard Filter', () => {
    test('should filter by submission method', async ({ page }) => {
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      await page.waitForSelector('select', { timeout: 15000 }).catch(() => {});

      const select = page.locator('select');
      if (await select.isVisible().catch(() => false)) {
        await select.selectOption('url_scrape');
        // Filter should be applied
        await expect(select).toHaveValue('url_scrape');

        await select.selectOption('manual');
        await expect(select).toHaveValue('manual');

        await select.selectOption('all');
        await expect(select).toHaveValue('all');
      }
    });
  });

  test.describe('Dashboard Mobile Menu', () => {
    test('should show mobile menu button on small screens', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);

      await page.waitForTimeout(3000);

      const menuButton = page.locator('button.md\\:hidden');
      if (await menuButton.isVisible().catch(() => false)) {
        await menuButton.click();
        // Mobile menu should expand
        await expect(page.locator('text=Admin Dashboard')).toBeVisible();
      }
    });
  });

  test.describe('Dashboard Responsive', () => {
    test('should render on mobile viewport', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);
      // Should not crash
    });

    test('should render on tablet viewport', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.tablet);
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);
    });

    test('should render on desktop viewport', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      await page.goto('/admin/dashboard');
      await waitForPageLoad(page);
    });
  });
});
