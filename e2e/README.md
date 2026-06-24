# E2E Testing Guide

## Overview

This project uses [Playwright](https://playwright.dev/) for end-to-end testing. The test suite covers all user-facing flows, API routes, responsive design, accessibility, and navigation patterns.

## Test Structure

```
e2e/
├── fixtures/
│   └── test-data.ts          # Shared test data, constants, and fixtures
├── helpers/
│   └── page-helpers.ts        # Reusable page interaction helpers
├── homepage.spec.ts           # Homepage tests (hero, navbar, stats, FAQ, footer, SEO)
├── jobs-listing.spec.ts       # Jobs listing page (/jobs) tests
├── jobs-filter.spec.ts        # Filtered jobs pages (/jobs/[filter]) tests
├── post-job.spec.ts           # Post job form tests (auto-extract, manual, validation)
├── admin.spec.ts              # Admin login & dashboard tests
├── api.spec.ts                # API route tests (submit, scrape endpoints)
├── navigation.spec.ts         # Cross-page navigation & user journey tests
├── accessibility-responsive.spec.ts  # Accessibility, responsive design, static assets
└── README.md                  # This file
```

## Prerequisites

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

3. Ensure the dev server can start (or is already running):
   ```bash
   npm run dev
   ```

## Running Tests

### Run All E2E Tests
```bash
npm run test:e2e
```

### Run with UI Mode (interactive)
```bash
npm run test:e2e:ui
```

### Run in Debug Mode
```bash
npm run test:e2e:debug
```

### Run with Browser Visible
```bash
npm run test:e2e:headed
```

### Run Specific Test Suites

| Command | Description |
|---------|-------------|
| `npm run test:e2e:homepage` | Homepage tests only |
| `npm run test:e2e:jobs` | Jobs listing & filter page tests |
| `npm run test:e2e:post-job` | Post job form tests |
| `npm run test:e2e:admin` | Admin login & dashboard tests |
| `npm run test:e2e:api` | API endpoint tests |
| `npm run test:e2e:nav` | Navigation & user journey tests |
| `npm run test:e2e:a11y` | Accessibility & responsive tests |

### Run by Browser

| Command | Description |
|---------|-------------|
| `npm run test:e2e:chromium` | Chromium only |
| `npm run test:e2e:firefox` | Firefox only |
| `npm run test:e2e:webkit` | WebKit (Safari) only |
| `npm run test:e2e:mobile` | Mobile viewports only |

### View Test Report
```bash
npm run test:e2e:report
```

## Test Coverage

### Pages Covered
- **Homepage** (`/`): Hero section, navbar, stats, trusted companies, categories, FAQ, footer, SEO meta tags
- **Jobs Listing** (`/jobs`): Search, job cards, empty state, SEO
- **Filtered Jobs** (`/jobs/[filter]`): All 12 valid filters (react, vue, angular, javascript, typescript, bangalore, mumbai, delhi, hyderabad, remote, full-time, contract), filter navigation, 404 for invalid filters
- **Post Job** (`/post-job`): Auto-extract tab, manual form, all form fields, validation, submission flow, success state
- **Admin Login** (`/admin/login`): Form structure, validation, error handling, navigation
- **Admin Dashboard** (`/admin/dashboard`): Stats cards, review queue, filter dropdown, responsive layout

### API Routes Covered
- `POST /api/jobs/submit`: Validation for all required fields, email/URL format validation, successful submission
- `GET /api/jobs/submit`: Email parameter validation, submission retrieval
- `POST /api/jobs/scrape`: URL validation, ATS type detection (Greenhouse, Lever, LinkedIn), scraping flow

### Cross-Cutting Concerns
- **Navigation**: Full user journeys, logo navigation, browser back/forward, direct URL access, 404 handling
- **Responsive Design**: Mobile (375px), tablet (768px), desktop (1440px) for all pages
- **Accessibility**: Keyboard navigation, ARIA labels, semantic HTML, form labels, external link attributes
- **Static Assets**: robots.txt, sitemap.xml, favicon.ico

## Configuration

The Playwright configuration is in `playwright.config.ts`. Key settings:

- **Test directory**: `./e2e`
- **Base URL**: `http://localhost:3000` (configurable via `BASE_URL` env var)
- **Browsers**: Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari
- **Retries**: 2 on CI, 0 locally
- **Screenshots**: On failure only
- **Traces**: On first retry
- **Web server**: Auto-starts `npm run dev`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BASE_URL` | Base URL for tests | `http://localhost:3000` |
| `CI` | Set to enable CI mode (retries, single worker) | - |

## Writing New Tests

1. Add test data to `e2e/fixtures/test-data.ts`
2. Add reusable helpers to `e2e/helpers/page-helpers.ts`
3. Create a new `.spec.ts` file in the `e2e/` directory
4. Follow existing patterns for consistency
