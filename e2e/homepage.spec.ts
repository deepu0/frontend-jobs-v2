import { test, expect } from '@playwright/test';
import {
  TRUSTED_COMPANIES,
  FAQ_QUESTIONS,
  CATEGORY_LINKS,
  VIEWPORTS,
} from './fixtures/test-data';
import { assertNavbarVisible, assertFooterVisible, waitForPageLoad } from './helpers/page-helpers';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await waitForPageLoad(page);
  });

  test.describe('Page Load & Title', () => {
    test('should load with correct page title', async ({ page }) => {
      await expect(page).toHaveTitle(/Frontend Jobs India/);
    });

    test('should have correct lang attribute on html', async ({ page }) => {
      const lang = await page.locator('html').getAttribute('lang');
      expect(lang).toBe('en');
    });

    test('should have dark class on html element', async ({ page }) => {
      const htmlClass = await page.locator('html').getAttribute('class');
      expect(htmlClass).toContain('dark');
    });
  });

  test.describe('Navbar', () => {
    test('should display navbar with logo', async ({ page }) => {
      await assertNavbarVisible(page);
    });

    test('should have sticky navbar', async ({ page }) => {
      const nav = page.locator('nav').first();
      await expect(nav).toHaveCSS('position', 'sticky');
    });

    test('should display "Frontend Jobs" text on desktop', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      const logoText = page.locator('nav a[href="/"] .hidden.sm\\:inline');
      await expect(logoText).toContainText('Frontend Jobs');
    });

    test('should display "FJ" abbreviation on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      const mobileLogoText = page.locator('nav a[href="/"] .sm\\:hidden');
      await expect(mobileLogoText).toContainText('FJ');
    });

    test('should show desktop nav links on wide viewport', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      const desktopNav = page.locator('.hidden.md\\:flex');
      await expect(desktopNav).toBeVisible();
      await expect(desktopNav.locator('a[href="/jobs"]')).toBeVisible();
      await expect(desktopNav.locator('a[href="/post-job"]')).toBeVisible();
      await expect(desktopNav.locator('a[href="/admin/login"]')).toBeVisible();
    });

    test('should show hamburger menu on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      const menuButton = page.locator('button[aria-label="Open menu"]');
      await expect(menuButton).toBeVisible();
    });

    test('should toggle mobile menu on hamburger click', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      const menuButton = page.locator('button[aria-label="Open menu"]');
      await menuButton.click();

      // Mobile nav links should be visible
      const mobileNav = page.locator('.md\\:hidden .py-4');
      await expect(mobileNav).toBeVisible();

      // Close menu
      const closeButton = page.locator('button[aria-label="Close menu"]');
      await closeButton.click();
    });

    test('should navigate to All Jobs from navbar', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      await page.locator('.hidden.md\\:flex a[href="/jobs"]').click();
      await expect(page).toHaveURL(/\/jobs$/);
    });

    test('should navigate to Post Job from navbar', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      await page.locator('.hidden.md\\:flex a[href="/post-job"]').click();
      await expect(page).toHaveURL(/\/post-job$/);
    });

    test('should navigate to Admin from navbar', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      await page.locator('.hidden.md\\:flex a[href="/admin/login"]').click();
      await expect(page).toHaveURL(/\/admin\/login$/);
    });

    test('mobile nav links should navigate correctly', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      const menuButton = page.locator('button[aria-label="Open menu"]');
      await menuButton.click();
      await page.locator('.md\\:hidden a[href="/jobs"]').click();
      await expect(page).toHaveURL(/\/jobs$/);
    });
  });

  test.describe('Hero Section', () => {
    test('should display hero heading', async ({ page }) => {
      const h1 = page.locator('h1');
      await expect(h1).toContainText('The largest job board for');
      await expect(h1).toContainText('Frontend Developers');
    });

    test('should display badge with active positions count', async ({ page }) => {
      await expect(page.locator('text=Now featuring 100+ active positions')).toBeVisible();
    });

    test('should display subtitle text', async ({ page }) => {
      await expect(
        page.locator('text=Discover the newest React, Vue, Angular, and JavaScript jobs')
      ).toBeVisible();
    });

    test('should have a search input', async ({ page }) => {
      const searchInput = page.locator('input[placeholder*="Search by title, company, or skills"]');
      await expect(searchInput).toBeVisible();
    });

    test('should have "Browse All Jobs" CTA button', async ({ page }) => {
      const browseBtn = page.locator('a:has-text("Browse All Jobs")');
      await expect(browseBtn).toBeVisible();
      await expect(browseBtn).toHaveAttribute('href', '/jobs');
    });

    test('should have "Remote Jobs" CTA button', async ({ page }) => {
      const remoteBtn = page.locator('a:has-text("Remote Jobs")');
      await expect(remoteBtn).toBeVisible();
      await expect(remoteBtn).toHaveAttribute('href', '/jobs/remote');
    });

    test('clicking "Browse All Jobs" navigates to /jobs', async ({ page }) => {
      await page.locator('a:has-text("Browse All Jobs")').click();
      await expect(page).toHaveURL(/\/jobs$/);
    });

    test('clicking "Remote Jobs" navigates to /jobs/remote', async ({ page }) => {
      await page.locator('a:has-text("Remote Jobs")').click();
      await expect(page).toHaveURL(/\/jobs\/remote$/);
    });
  });

  test.describe('Trusted By Section', () => {
    test('should display "Trusted by talent from" label', async ({ page }) => {
      await expect(page.locator('text=Trusted by talent from')).toBeVisible();
    });

    for (const company of TRUSTED_COMPANIES) {
      test(`should display ${company} in trusted companies`, async ({ page }) => {
        await expect(page.locator(`section >> text="${company}"`)).toBeVisible();
      });
    }
  });

  test.describe('Stats Section', () => {
    test('should display "40+" product companies stat', async ({ page }) => {
      await expect(page.locator('text=40+')).toBeVisible();
      await expect(page.locator('text=Product Companies')).toBeVisible();
    });

    test('should display "100+" active jobs stat', async ({ page }) => {
      await expect(page.locator('text=100+')).toBeVisible();
      await expect(page.locator('text=Active Jobs')).toBeVisible();
    });

    test('should display "10k+" developers helped stat', async ({ page }) => {
      await expect(page.locator('text=10k+')).toBeVisible();
      await expect(page.locator('text=Developers Helped')).toBeVisible();
    });
  });

  test.describe('Browse by Category Section', () => {
    test('should display "Browse by Category" heading', async ({ page }) => {
      await expect(page.locator('text=Browse by Category')).toBeVisible();
    });

    for (const category of CATEGORY_LINKS) {
      test(`should display "${category.name}" category link`, async ({ page }) => {
        const link = page.locator(`a[href="${category.href}"]`);
        await expect(link).toBeVisible();
        await expect(link).toContainText(category.name);
      });

      test(`clicking "${category.name}" navigates to ${category.href}`, async ({ page }) => {
        await page.locator(`a[href="${category.href}"]`).click();
        await expect(page).toHaveURL(new RegExp(category.href.replace(/\//g, '\\/')));
      });
    }
  });

  test.describe('FAQ Section', () => {
    test('should display FAQ heading', async ({ page }) => {
      await expect(page.locator('text=Frequently Asked Questions')).toBeVisible();
    });

    for (const question of FAQ_QUESTIONS) {
      test(`should display FAQ: "${question}"`, async ({ page }) => {
        await expect(page.locator(`text=${question}`)).toBeVisible();
      });
    }

    test('should display FAQ answers', async ({ page }) => {
      await expect(
        page.locator('text=We list React, Vue, Angular, JavaScript, TypeScript')
      ).toBeVisible();
      await expect(
        page.locator('text=Yes, completely free for job seekers')
      ).toBeVisible();
    });
  });

  test.describe('Footer', () => {
    test('should display footer', async ({ page }) => {
      await assertFooterVisible(page);
    });

    test('should display copyright text', async ({ page }) => {
      await expect(page.locator('text=© 2026 Frontend Jobs India')).toBeVisible();
    });

    test('should display "Made with" text', async ({ page }) => {
      await expect(page.locator('text=Made with')).toBeVisible();
    });
  });

  test.describe('SEO Meta Tags', () => {
    test('should have meta description', async ({ page }) => {
      const content = await page.locator('meta[name="description"]').getAttribute('content');
      expect(content).toBeTruthy();
      expect(content).toContain('Frontend');
    });

    test('should have OG title', async ({ page }) => {
      const content = await page.locator('meta[property="og:title"]').getAttribute('content');
      expect(content).toBeTruthy();
    });

    test('should have OG description', async ({ page }) => {
      const content = await page.locator('meta[property="og:description"]').getAttribute('content');
      expect(content).toBeTruthy();
    });

    test('should have OG type', async ({ page }) => {
      const content = await page.locator('meta[property="og:type"]').getAttribute('content');
      expect(content).toBe('website');
    });

    test('should have OG image', async ({ page }) => {
      const content = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(content).toBeTruthy();
    });

    test('should have twitter card meta', async ({ page }) => {
      const content = await page.locator('meta[name="twitter:card"]').getAttribute('content');
      expect(content).toBe('summary_large_image');
    });

    test('should have canonical URL', async ({ page }) => {
      const canonical = page.locator('link[rel="canonical"]');
      await expect(canonical).toHaveAttribute('href', /\//);
    });
  });
});
