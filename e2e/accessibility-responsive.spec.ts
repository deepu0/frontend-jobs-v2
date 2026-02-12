import { test, expect } from '@playwright/test';
import { waitForPageLoad } from './helpers/page-helpers';
import { VIEWPORTS } from './fixtures/test-data';

test.describe('Accessibility', () => {

  test.describe('Keyboard Navigation', () => {
    test('should be able to tab through homepage elements', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);

      // Tab to first focusable element
      await page.keyboard.press('Tab');
      const firstFocused = await page.evaluate(() => document.activeElement?.tagName);
      expect(firstFocused).toBeTruthy();
    });

    test('should be able to tab through post-job form fields', async ({ page }) => {
      await page.goto('/post-job');
      await waitForPageLoad(page);

      // Tab through form fields
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press('Tab');
      }
      const focused = await page.evaluate(() => document.activeElement?.tagName);
      expect(['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A']).toContain(focused);
    });

    test('should be able to tab through admin login form', async ({ page }) => {
      await page.goto('/admin/login');
      await waitForPageLoad(page);

      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      const focused = await page.evaluate(() => document.activeElement?.tagName);
      expect(['INPUT', 'BUTTON', 'A']).toContain(focused);
    });

    test('should submit admin login form with Enter key', async ({ page }) => {
      await page.goto('/admin/login');
      await waitForPageLoad(page);

      await page.fill('input[type="email"]', 'test@example.com');
      await page.fill('input[type="password"]', 'testpassword');
      await page.keyboard.press('Enter');

      // Should attempt login (either error or redirect)
      await page.waitForTimeout(2000);
    });
  });

  test.describe('ARIA & Semantic HTML', () => {
    test('homepage should have h1 heading', async ({ page }) => {
      await page.goto('/');
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);
    });

    test('jobs page should have h1 heading', async ({ page }) => {
      await page.goto('/jobs');
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);
    });

    test('post-job page should have h1 heading', async ({ page }) => {
      await page.goto('/post-job');
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);
    });

    test('mobile menu button should have aria-label', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/');
      await waitForPageLoad(page);

      const menuButton = page.locator('button[aria-label]');
      await expect(menuButton.first()).toBeVisible();
      const label = await menuButton.first().getAttribute('aria-label');
      expect(label).toBeTruthy();
    });

    test('external links should have rel="noopener noreferrer"', async ({ page }) => {
      await page.goto('/jobs');
      await waitForPageLoad(page);

      const externalLinks = page.locator('a[target="_blank"]');
      const count = await externalLinks.count();
      for (let i = 0; i < Math.min(count, 5); i++) {
        const rel = await externalLinks.nth(i).getAttribute('rel');
        expect(rel).toContain('noopener');
        expect(rel).toContain('noreferrer');
      }
    });

    test('form inputs should have associated labels', async ({ page }) => {
      await page.goto('/post-job');
      await waitForPageLoad(page);

      // Check that label elements exist near inputs
      const labels = page.locator('label');
      const labelCount = await labels.count();
      expect(labelCount).toBeGreaterThan(5);
    });

    test('required inputs should have required attribute', async ({ page }) => {
      await page.goto('/post-job');
      await waitForPageLoad(page);

      const requiredInputs = page.locator('input[required], textarea[required]');
      const count = await requiredInputs.count();
      expect(count).toBeGreaterThan(3);
    });
  });

  test.describe('Images & Icons', () => {
    test('homepage should not have broken images', async ({ page }) => {
      await page.goto('/');
      await waitForPageLoad(page);

      const images = page.locator('img');
      const count = await images.count();
      for (let i = 0; i < count; i++) {
        const naturalWidth = await images.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth);
        expect(naturalWidth).toBeGreaterThan(0);
      }
    });
  });
});

test.describe('Responsive Design', () => {

  test.describe('Homepage Responsive', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
      test(`should render correctly on ${name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/');
        await waitForPageLoad(page);

        // Core elements should be visible
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('text=Browse All Jobs')).toBeVisible();
        await expect(page.locator('footer')).toBeVisible();
      });
    }

    test('hero search bar should be responsive', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/');
      await waitForPageLoad(page);

      const searchInput = page.locator('input[placeholder*="Search by title"]');
      const box = await searchInput.boundingBox();
      expect(box?.width).toBeGreaterThan(250);
      expect(box?.width).toBeLessThan(400);
    });

    test('stats should stack on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/');
      await waitForPageLoad(page);

      // All stats should be visible
      await expect(page.locator('text=Product Companies')).toBeVisible();
      await expect(page.locator('text=Active Jobs')).toBeVisible();
      await expect(page.locator('text=Developers Helped')).toBeVisible();
    });

    test('category links should wrap on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/');
      await waitForPageLoad(page);

      // All category links should still be visible
      await expect(page.locator('a[href="/jobs/react"]')).toBeVisible();
      await expect(page.locator('a[href="/jobs/remote"]')).toBeVisible();
    });
  });

  test.describe('Jobs Page Responsive', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
      test(`should render correctly on ${name}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/jobs');
        await waitForPageLoad(page);

        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('input[placeholder*="Search"]')).toBeVisible();
      });
    }
  });

  test.describe('Post Job Page Responsive', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
      test(`should render correctly on ${name}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/post-job');
        await waitForPageLoad(page);

        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('button[type="submit"]')).toBeVisible();
      });
    }

    test('form should use full width on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await page.goto('/post-job');
      await waitForPageLoad(page);

      const submitBtn = page.locator('button[type="submit"]');
      const box = await submitBtn.boundingBox();
      // Button should be nearly full width
      expect(box?.width).toBeGreaterThan(300);
    });
  });

  test.describe('Admin Login Responsive', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
      test(`should render correctly on ${name}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/admin/login');
        await waitForPageLoad(page);

        await expect(page.locator('form')).toBeVisible();
        await expect(page.locator('button[type="submit"]')).toBeVisible();
      });
    }
  });

  test.describe('Filter Page Responsive', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
      test(`should render correctly on ${name}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/jobs/react');
        await waitForPageLoad(page);

        await expect(page.locator('h1')).toBeVisible();
        // Filter tags should be visible
        const filterTags = page.locator('a.rounded-full');
        expect(await filterTags.count()).toBeGreaterThan(0);
      });
    }
  });
});

test.describe('Static Assets', () => {
  test('robots.txt should be accessible', async ({ request }) => {
    const response = await request.get('/robots.txt');
    expect(response.status()).toBe(200);
  });

  test('sitemap.xml should be accessible', async ({ request }) => {
    const response = await request.get('/sitemap.xml');
    expect(response.status()).toBe(200);
  });

  test('favicon should be accessible', async ({ request }) => {
    const response = await request.get('/favicon.ico');
    expect(response.status()).toBe(200);
  });
});
