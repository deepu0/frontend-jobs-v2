/**
 * Scraper configuration — centralised constants and tuning knobs.
 *
 * All values can be overridden via environment variables so operators
 * can adjust behaviour without redeploying.
 */

// ---------------------------------------------------------------------------
// User-Agent rotation pool — realistic, modern browser strings
// ---------------------------------------------------------------------------
export const USER_AGENTS: readonly string[] = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4_1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:125.0) Gecko/20100101 Firefox/125.0",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 14.4; rv:125.0) Gecko/20100101 Firefox/125.0",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Safari/605.1.15",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 Edg/124.0.0.0",
] as const;

/** Pick a random User-Agent from the pool. */
export function randomUserAgent(): string {
  return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

// ---------------------------------------------------------------------------
// Request defaults
// ---------------------------------------------------------------------------
export const REQUEST_TIMEOUT_MS = Number(
  process.env.SCRAPER_TIMEOUT_MS ?? 15_000,
);

export const MAX_RETRIES = Number(process.env.SCRAPER_MAX_RETRIES ?? 2);

/** Base delay (ms) for exponential back-off between retries. */
export const RETRY_BASE_DELAY_MS = Number(
  process.env.SCRAPER_RETRY_BASE_DELAY_MS ?? 1_000,
);

/** Maximum response body size we are willing to accept (bytes). */
export const MAX_RESPONSE_SIZE = Number(
  process.env.SCRAPER_MAX_RESPONSE_SIZE ?? 5 * 1024 * 1024, // 5 MB
);

/** Maximum length of the description field stored in the DB. */
export const MAX_DESCRIPTION_LENGTH = 5_000;

/** Maximum number of skills to extract. */
export const MAX_SKILLS = 15;

/** Maximum number of requirements to extract. */
export const MAX_REQUIREMENTS = 12;

// ---------------------------------------------------------------------------
// Proxy support (optional)
// ---------------------------------------------------------------------------
export const PROXY_URL: string | undefined = process.env.SCRAPER_PROXY_URL;

// ---------------------------------------------------------------------------
// Rate-limiting — simple per-domain token bucket
// ---------------------------------------------------------------------------
export const RATE_LIMIT_REQUESTS_PER_MINUTE = Number(
  process.env.SCRAPER_RATE_LIMIT_RPM ?? 20,
);

// ---------------------------------------------------------------------------
// Allowed URL schemes (security)
// ---------------------------------------------------------------------------
export const ALLOWED_PROTOCOLS = ["https:", "http:"] as const;

/** Domains we refuse to scrape (internal / sensitive). */
export const BLOCKED_DOMAINS = [
  "localhost",
  "127.0.0.1",
  "0.0.0.0",
  "169.254.169.254", // AWS metadata
  "metadata.google.internal",
] as const;

// ---------------------------------------------------------------------------
// Skill keywords (expanded)
// ---------------------------------------------------------------------------
export const SKILL_KEYWORDS: readonly string[] = [
  // Frameworks / libraries
  "react",
  "vue",
  "angular",
  "svelte",
  "next.js",
  "nuxt",
  "gatsby",
  "remix",
  "astro",
  "solid.js",
  // Languages
  "javascript",
  "typescript",
  "python",
  "go",
  "rust",
  "java",
  "ruby",
  "php",
  "swift",
  "kotlin",
  // Markup / styling
  "html",
  "css",
  "sass",
  "scss",
  "less",
  "tailwind",
  "bootstrap",
  "styled-components",
  "emotion",
  // State management
  "redux",
  "mobx",
  "zustand",
  "recoil",
  "jotai",
  "xstate",
  // Build tools
  "webpack",
  "vite",
  "rollup",
  "parcel",
  "turbopack",
  "esbuild",
  // Testing
  "jest",
  "vitest",
  "cypress",
  "playwright",
  "testing library",
  "storybook",
  // VCS / CI
  "git",
  "github",
  "gitlab",
  "bitbucket",
  "ci/cd",
  "github actions",
  // Cloud / infra
  "aws",
  "gcp",
  "azure",
  "vercel",
  "netlify",
  "cloudflare",
  "docker",
  "kubernetes",
  "terraform",
  // Data / API
  "graphql",
  "rest",
  "trpc",
  "prisma",
  "drizzle",
  "mongodb",
  "postgresql",
  "redis",
  "elasticsearch",
  // Misc
  "figma",
  "accessibility",
  "a11y",
  "seo",
  "performance",
  "web components",
  "pwa",
  "webgl",
  "three.js",
] as const;
