/**
 * Reusable page helper functions for E2E tests
 */
import { Page, expect } from '@playwright/test';

/**
 * Wait for the page to be fully loaded (network idle)
 */
export async function waitForPageLoad(page: Page) {
  await page.waitForLoadState('networkidle');
}

/**
 * Assert that the navbar is visible and contains expected elements
 */
export async function assertNavbarVisible(page: Page) {
  const nav = page.locator('nav').first();
  await expect(nav).toBeVisible();
  await expect(nav.locator('a[href="/"]')).toBeVisible();
}

/**
 * Assert footer is visible with expected content
 */
export async function assertFooterVisible(page: Page) {
  const footer = page.locator('footer');
  await expect(footer).toBeVisible();
  await expect(footer.locator('text=Frontend Jobs')).toBeVisible();
  await expect(footer.locator('text=© 2026')).toBeVisible();
}

/**
 * Navigate using the navbar link
 */
export async function clickNavLink(page: Page, label: string) {
  // Use desktop nav links (hidden md:flex)
  const desktopNav = page.locator('.hidden.md\\:flex');
  await desktopNav.locator(`text=${label}`).click();
}

/**
 * Open mobile menu and click a link
 */
export async function clickMobileNavLink(page: Page, label: string) {
  const menuButton = page.locator('button[aria-label="Open menu"], button[aria-label="Close menu"]');
  await menuButton.click();
  await page.locator(`a:has-text("${label}")`).click();
}

/**
 * Fill the post job form with test data
 */
export async function fillPostJobForm(page: Page, data: {
  title: string;
  company: string;
  location: string;
  description: string;
  link: string;
  submitter_email: string;
  submitter_name?: string;
  skills?: string;
  requirements?: string;
  salary?: string;
  is_remote?: boolean;
  job_type?: string;
}) {
  await page.fill('input[placeholder*="Senior Frontend"]', data.title);
  await page.fill('input[placeholder*="Company Name"]', data.company);
  await page.fill('input[placeholder*="Bangalore"]', data.location);
  await page.fill('textarea[placeholder*="Describe"]', data.description);
  await page.fill('input[placeholder*="careers"]', data.link);
  await page.fill('input[type="email"]', data.submitter_email);

  if (data.submitter_name) {
    await page.fill('input[placeholder*="John Doe"]', data.submitter_name);
  }
  if (data.skills) {
    await page.fill('input[placeholder*="React, TypeScript"]', data.skills);
  }
  if (data.requirements) {
    await page.fill('textarea[placeholder*="3+ years"]', data.requirements);
  }
  if (data.salary) {
    await page.fill('input[placeholder*="₹15L"]', data.salary);
  }
  if (data.is_remote) {
    await page.check('input[type="checkbox"]');
  }
}

/**
 * Assert a job card is visible with expected structure
 */
export async function assertJobCardStructure(page: Page) {
  const card = page.locator('.job-card').first();
  await expect(card).toBeVisible();
  // Each card should have a company initial, title, location, and apply button
  await expect(card.locator('h2')).toBeVisible();
  await expect(card.locator('text=Apply')).toBeVisible();
}

/**
 * Check that meta tags exist for SEO
 */
export async function assertSEOMetaTags(page: Page) {
  const metaDescription = page.locator('meta[name="description"]');
  await expect(metaDescription).toHaveAttribute('content', /.+/);

  const ogTitle = page.locator('meta[property="og:title"]');
  await expect(ogTitle).toHaveAttribute('content', /.+/);
}

/**
 * Fill admin login form
 */
export async function fillAdminLoginForm(page: Page, email: string, password: string) {
  await page.fill('input[type="email"]', email);
  await page.fill('input[type="password"]', password);
  await page.click('button[type="submit"]');
}

/**
 * Assert error message is displayed
 */
export async function assertErrorMessage(page: Page, message?: string) {
  if (message) {
    await expect(page.locator(`text=${message}`)).toBeVisible();
  } else {
    // Check for any error-styled element
    const errorEl = page.locator('[class*="destructive"], [class*="error"]');
    await expect(errorEl.first()).toBeVisible();
  }
}
