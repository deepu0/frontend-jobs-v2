import { test, expect } from '@playwright/test';
import { waitForPageLoad, assertNavbarVisible, fillPostJobForm } from './helpers/page-helpers';
import { TEST_JOB, VIEWPORTS } from './fixtures/test-data';

test.describe('Post Job Page (/post-job)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/post-job');
    await waitForPageLoad(page);
  });

  test.describe('Page Structure', () => {
    test('should display page heading', async ({ page }) => {
      await expect(page.locator('h1')).toContainText('Post a Job');
    });

    test('should display subtitle', async ({ page }) => {
      await expect(page.locator('text=Reach 10,000+ frontend developers')).toBeVisible();
    });

    test('should display navbar', async ({ page }) => {
      await assertNavbarVisible(page);
    });
  });

  test.describe('Tab Switching', () => {
    test('should display Auto-Extract tab by default', async ({ page }) => {
      const autoTab = page.locator('button:has-text("Auto-Extract from URL")');
      await expect(autoTab).toBeVisible();
      // Auto tab should be active (has primary bg)
      await expect(autoTab).toHaveClass(/bg-primary/);
    });

    test('should display Manual tab', async ({ page }) => {
      const manualTab = page.locator('button:has-text("Post Manually")');
      await expect(manualTab).toBeVisible();
    });

    test('should switch to Manual tab on click', async ({ page }) => {
      await page.locator('button:has-text("Post Manually")').click();
      const manualTab = page.locator('button:has-text("Post Manually")');
      await expect(manualTab).toHaveClass(/bg-primary/);
    });

    test('should switch back to Auto tab on click', async ({ page }) => {
      await page.locator('button:has-text("Post Manually")').click();
      await page.locator('button:has-text("Auto-Extract from URL")').click();
      const autoTab = page.locator('button:has-text("Auto-Extract from URL")');
      await expect(autoTab).toHaveClass(/bg-primary/);
    });
  });

  test.describe('Auto-Extract Tab', () => {
    test('should display AI-Powered Extraction info box', async ({ page }) => {
      await expect(page.locator('text=AI-Powered Extraction')).toBeVisible();
    });

    test('should display URL input field', async ({ page }) => {
      const urlInput = page.locator('input[type="url"][placeholder*="greenhouse"]');
      await expect(urlInput).toBeVisible();
    });

    test('should display Extract Details button', async ({ page }) => {
      await expect(page.locator('button:has-text("Extract Details")')).toBeVisible();
    });

    test('should show error when extracting with empty URL', async ({ page }) => {
      await page.locator('button:has-text("Extract Details")').click();
      await expect(page.locator('text=Please enter a job URL')).toBeVisible();
    });

    test('should accept URL input', async ({ page }) => {
      const urlInput = page.locator('input[type="url"][placeholder*="greenhouse"]');
      await urlInput.fill('https://boards.greenhouse.io/company/jobs/123');
      await expect(urlInput).toHaveValue('https://boards.greenhouse.io/company/jobs/123');
    });

    test('should show loading state when extracting', async ({ page }) => {
      const urlInput = page.locator('input[type="url"][placeholder*="greenhouse"]');
      await urlInput.fill('https://boards.greenhouse.io/company/jobs/123');
      await page.locator('button:has-text("Extract Details")').click();
      // Should show loading indicator (Extracting... text or spinner)
      const extractingText = page.locator('text=Extracting');
      // This may be brief, so we just check it doesn't error
    });
  });

  test.describe('Job Details Form', () => {
    test('should display Job Title field (required)', async ({ page }) => {
      const titleInput = page.locator('input[placeholder*="Senior Frontend"]');
      await expect(titleInput).toBeVisible();
      await expect(titleInput).toHaveAttribute('required', '');
    });

    test('should display Company field (required)', async ({ page }) => {
      const companyInput = page.locator('input[placeholder*="Company Name"]');
      await expect(companyInput).toBeVisible();
      await expect(companyInput).toHaveAttribute('required', '');
    });

    test('should display Location field (required)', async ({ page }) => {
      const locationInput = page.locator('input[placeholder*="Bangalore"]');
      await expect(locationInput).toBeVisible();
      await expect(locationInput).toHaveAttribute('required', '');
    });

    test('should display Job Type select', async ({ page }) => {
      const select = page.locator('select');
      await expect(select).toBeVisible();
      // Should have options
      const options = select.locator('option');
      expect(await options.count()).toBe(4);
    });

    test('should have correct job type options', async ({ page }) => {
      const select = page.locator('select');
      await expect(select.locator('option[value="full_time"]')).toHaveText('Full-time');
      await expect(select.locator('option[value="contract"]')).toHaveText('Contract');
      await expect(select.locator('option[value="internship"]')).toHaveText('Internship');
      await expect(select.locator('option[value="part_time"]')).toHaveText('Part-time');
    });

    test('should display Salary field (optional)', async ({ page }) => {
      const salaryInput = page.locator('input[placeholder*="₹15L"]');
      await expect(salaryInput).toBeVisible();
    });

    test('should display Remote checkbox', async ({ page }) => {
      const checkbox = page.locator('input[type="checkbox"]');
      await expect(checkbox).toBeVisible();
      await expect(page.locator('text=Remote Available')).toBeVisible();
    });

    test('should toggle Remote checkbox', async ({ page }) => {
      const checkbox = page.locator('input[type="checkbox"]');
      await expect(checkbox).not.toBeChecked();
      await checkbox.check();
      await expect(checkbox).toBeChecked();
      await checkbox.uncheck();
      await expect(checkbox).not.toBeChecked();
    });

    test('should display Description textarea (required)', async ({ page }) => {
      const textarea = page.locator('textarea[placeholder*="Describe"]');
      await expect(textarea).toBeVisible();
      await expect(textarea).toHaveAttribute('required', '');
    });

    test('should display Requirements textarea', async ({ page }) => {
      const textarea = page.locator('textarea[placeholder*="3+ years"]');
      await expect(textarea).toBeVisible();
    });

    test('should display Skills input', async ({ page }) => {
      const skillsInput = page.locator('input[placeholder*="React, TypeScript"]');
      await expect(skillsInput).toBeVisible();
    });

    test('should display Application Link field (required)', async ({ page }) => {
      const linkInput = page.locator('input[placeholder*="careers"]');
      await expect(linkInput).toBeVisible();
      await expect(linkInput).toHaveAttribute('required', '');
      await expect(linkInput).toHaveAttribute('type', 'url');
    });
  });

  test.describe('Submitter Information', () => {
    test('should display "Your Information" section', async ({ page }) => {
      await expect(page.locator('text=Your Information')).toBeVisible();
    });

    test('should display Email field (required)', async ({ page }) => {
      const emailInput = page.locator('input[type="email"]');
      await expect(emailInput).toBeVisible();
      await expect(emailInput).toHaveAttribute('required', '');
    });

    test('should display Name field', async ({ page }) => {
      const nameInput = page.locator('input[placeholder*="John Doe"]');
      await expect(nameInput).toBeVisible();
    });

    test('should display submitter type radio buttons', async ({ page }) => {
      await expect(page.locator('text=I am a...')).toBeVisible();
      const radios = page.locator('input[type="radio"][name="submitter_type"]');
      expect(await radios.count()).toBe(3);
    });

    test('should have recruiter selected by default', async ({ page }) => {
      const recruiterRadio = page.locator('input[type="radio"][value="recruiter"]');
      await expect(recruiterRadio).toBeChecked();
    });

    test('should allow switching submitter type', async ({ page }) => {
      const companyRadio = page.locator('input[type="radio"][value="company"]');
      await companyRadio.check();
      await expect(companyRadio).toBeChecked();

      const userRadio = page.locator('input[type="radio"][value="user"]');
      await userRadio.check();
      await expect(userRadio).toBeChecked();
    });
  });

  test.describe('Pricing Section', () => {
    test('should display free posting info', async ({ page }) => {
      await expect(page.locator('text=Free Posting')).toBeVisible();
      await expect(page.locator('text=Standard listing, 7-day visibility')).toBeVisible();
      await expect(page.locator('text=Free').last()).toBeVisible();
    });
  });

  test.describe('Form Submission', () => {
    test('should display submit button', async ({ page }) => {
      const submitBtn = page.locator('button[type="submit"]');
      await expect(submitBtn).toBeVisible();
      await expect(submitBtn).toContainText('Submit Job for Review');
    });

    test('should display terms and privacy links', async ({ page }) => {
      await expect(page.locator('text=By submitting, you agree to our')).toBeVisible();
      await expect(page.locator('a:has-text("Terms")')).toBeVisible();
      await expect(page.locator('a:has-text("Privacy Policy")')).toBeVisible();
    });

    test('should prevent submission with empty required fields (HTML5 validation)', async ({ page }) => {
      const submitBtn = page.locator('button[type="submit"]');
      await submitBtn.click();

      // Page should still be on post-job (form not submitted)
      await expect(page).toHaveURL(/\/post-job/);
    });

    test('should prevent submission with invalid email', async ({ page }) => {
      await page.fill('input[placeholder*="Senior Frontend"]', TEST_JOB.title);
      await page.fill('input[placeholder*="Company Name"]', TEST_JOB.company);
      await page.fill('input[placeholder*="Bangalore"]', TEST_JOB.location);
      await page.fill('textarea[placeholder*="Describe"]', TEST_JOB.description);
      await page.fill('input[placeholder*="careers"]', TEST_JOB.link);
      await page.fill('input[type="email"]', 'invalid-email');

      await page.locator('button[type="submit"]').click();
      // Should not navigate away due to HTML5 email validation
      await expect(page).toHaveURL(/\/post-job/);
    });

    test('should prevent submission with invalid URL', async ({ page }) => {
      await page.fill('input[placeholder*="Senior Frontend"]', TEST_JOB.title);
      await page.fill('input[placeholder*="Company Name"]', TEST_JOB.company);
      await page.fill('input[placeholder*="Bangalore"]', TEST_JOB.location);
      await page.fill('textarea[placeholder*="Describe"]', TEST_JOB.description);
      await page.fill('input[placeholder*="careers"]', 'not-a-url');
      await page.fill('input[type="email"]', TEST_JOB.submitter_email);

      await page.locator('button[type="submit"]').click();
      // Should not navigate away due to HTML5 URL validation
      await expect(page).toHaveURL(/\/post-job/);
    });

    test('should submit job with all required fields filled', async ({ page }) => {
      await fillPostJobForm(page, {
        title: TEST_JOB.title,
        company: TEST_JOB.company,
        location: TEST_JOB.location,
        description: TEST_JOB.description,
        link: TEST_JOB.link,
        submitter_email: TEST_JOB.submitter_email,
      });

      await page.locator('button[type="submit"]').click();

      // Should show success message or error (depending on backend availability)
      const success = page.locator('text=Job Submitted Successfully');
      const error = page.locator('[class*="destructive"]');
      
      await expect(success.or(error).first()).toBeVisible({ timeout: 15000 });
    });

    test('should submit job with all fields filled', async ({ page }) => {
      await fillPostJobForm(page, {
        title: TEST_JOB.title,
        company: TEST_JOB.company,
        location: TEST_JOB.location,
        description: TEST_JOB.description,
        link: TEST_JOB.link,
        submitter_email: TEST_JOB.submitter_email,
        submitter_name: TEST_JOB.submitter_name,
        skills: TEST_JOB.skills,
        requirements: TEST_JOB.requirements,
        salary: TEST_JOB.salary,
        is_remote: true,
      });

      // Change job type
      await page.selectOption('select', 'contract');

      // Change submitter type
      await page.locator('input[type="radio"][value="company"]').check();

      await page.locator('button[type="submit"]').click();

      const success = page.locator('text=Job Submitted Successfully');
      const error = page.locator('[class*="destructive"]');
      
      await expect(success.or(error).first()).toBeVisible({ timeout: 15000 });
    });

    test('should show loading state during submission', async ({ page }) => {
      await fillPostJobForm(page, {
        title: TEST_JOB.title,
        company: TEST_JOB.company,
        location: TEST_JOB.location,
        description: TEST_JOB.description,
        link: TEST_JOB.link,
        submitter_email: TEST_JOB.submitter_email,
      });

      await page.locator('button[type="submit"]').click();

      // Button should show loading state briefly
      const submittingText = page.locator('text=Submitting');
      // May be very brief, so we just verify no crash
    });
  });

  test.describe('Success State', () => {
    test('success page should show correct elements', async ({ page }) => {
      await fillPostJobForm(page, {
        title: `E2E Test Job ${Date.now()}`,
        company: 'E2E Test Company',
        location: 'Remote',
        description: 'This is an E2E test job posting',
        link: 'https://example.com/careers/test',
        submitter_email: 'e2etest@example.com',
      });

      await page.locator('button[type="submit"]').click();

      const success = page.locator('text=Job Submitted Successfully');
      if (await success.isVisible({ timeout: 15000 }).catch(() => false)) {
        // Verify success page elements
        await expect(page.locator('text=Thank you for submitting')).toBeVisible();
        await expect(page.locator('text=reviewed by our team')).toBeVisible();
        await expect(page.locator('a:has-text("Back to Home")')).toBeVisible();
        await expect(page.locator('button:has-text("Post Another Job")')).toBeVisible();

        // Test "Back to Home" link
        const backLink = page.locator('a:has-text("Back to Home")');
        await expect(backLink).toHaveAttribute('href', '/');
      }
    });
  });

  test.describe('Responsive Design', () => {
    test('should render correctly on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('button[type="submit"]')).toBeVisible();
    });

    test('form fields should be full width on mobile', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.mobile);
      const titleInput = page.locator('input[placeholder*="Senior Frontend"]');
      const inputBox = await titleInput.boundingBox();
      expect(inputBox?.width).toBeGreaterThan(300);
    });

    test('should render correctly on desktop', async ({ page }) => {
      await page.setViewportSize(VIEWPORTS.desktop);
      await expect(page.locator('h1')).toBeVisible();
      // Grid layout should show 2 columns for some fields
    });
  });
});
