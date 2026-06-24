/**
 * ATS-specific scraping strategies.
 *
 * Each provider returns a Partial<ScrapedJob> — the route handler
 * fills in defaults for any missing fields.
 */

import * as cheerio from "cheerio";
import { fetchWithRetry } from "./http";
import {
  extractSkills,
  extractRequirements,
  truncateDescription,
  sanitiseText,
  normaliseJobType,
  detectRemote,
} from "./parsers";

// ---------------------------------------------------------------------------
// Shared types
// ---------------------------------------------------------------------------
export interface ScrapedJob {
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  skills: string[];
  job_type: string;
  is_remote: boolean;
}

export type ATSType =
  | "greenhouse"
  | "lever"
  | "linkedin"
  | "workday"
  | "ashby"
  | "generic";

// ---------------------------------------------------------------------------
// ATS detection
// ---------------------------------------------------------------------------
const ATS_PATTERNS: { type: ATSType; test: (url: string) => boolean }[] = [
  {
    type: "greenhouse",
    test: (u) =>
      u.includes("boards.greenhouse.io") ||
      u.includes("job-boards.greenhouse.io"),
  },
  { type: "lever", test: (u) => u.includes("jobs.lever.co") },
  { type: "linkedin", test: (u) => u.includes("linkedin.com/jobs") },
  { type: "workday", test: (u) => u.includes("myworkdayjobs.com") },
  {
    type: "ashby",
    test: (u) =>
      u.includes("jobs.ashbyhq.com") || u.includes("app.ashbyhq.com"),
  },
];

export function detectATSType(url: string): ATSType {
  for (const { type, test } of ATS_PATTERNS) {
    if (test(url)) return type;
  }
  return "generic";
}

// ---------------------------------------------------------------------------
// Provider registry
// ---------------------------------------------------------------------------
type ScrapeFunction = (url: string) => Promise<Partial<ScrapedJob>>;

const providers: Record<ATSType, ScrapeFunction> = {
  greenhouse: scrapeGreenhouse,
  lever: scrapeLever,
  linkedin: scrapeLinkedIn,
  workday: scrapeGeneric, // Workday is heavily JS-rendered; fall back to generic
  ashby: scrapeAshby,
  generic: scrapeGeneric,
};

export function getProvider(ats: ATSType): ScrapeFunction {
  return providers[ats] ?? scrapeGeneric;
}

// ---------------------------------------------------------------------------
// Greenhouse
// ---------------------------------------------------------------------------
async function scrapeGreenhouse(url: string): Promise<Partial<ScrapedJob>> {
  const response = await fetchWithRetry(url);
  const $ = cheerio.load(response.data);

  const title = sanitiseText(
    $("h1.app-title, .job-post-title, h1").first().text(),
  );
  const company = sanitiseText(
    $(
      ".company-name, .app-header-company-name, [data-company-name]",
    )
      .first()
      .text(),
  );
  const location = sanitiseText(
    $(".location, .job-post-location, .location-name").first().text(),
  );

  const rawDescription =
    $("#content, .job-post-content, .job-description").first().text() || "";

  const description = truncateDescription(rawDescription);

  return {
    title,
    company,
    location,
    description,
    requirements: extractRequirements(rawDescription),
    skills: extractSkills(rawDescription),
    job_type: normaliseJobType(rawDescription),
    is_remote: detectRemote(rawDescription, location),
  };
}

// ---------------------------------------------------------------------------
// Lever — prefer public API, fall back to HTML
// ---------------------------------------------------------------------------
async function scrapeLever(url: string): Promise<Partial<ScrapedJob>> {
  const match = url.match(/jobs\.lever\.co\/([^/]+)\/([^/?#]+)/);

  if (match) {
    const [, companySlug, postingId] = match;
    const apiUrl = `https://api.lever.co/v0/postings/${companySlug}/${postingId}`;

    try {
      const response = await fetchWithRetry(apiUrl, { json: true });
      const data = response.data;

      const rawDescription = [
        data.descriptionPlain ?? data.description ?? "",
        ...(data.lists ?? []).map(
          (l: { text?: string; content?: string }) =>
            `${l.text ?? ""}\n${l.content ?? ""}`,
        ),
      ].join("\n");

      const reqList =
        data.lists?.find((l: { text?: string }) =>
          /requirement|qualification/i.test(l.text ?? ""),
        );

      return {
        title: sanitiseText(data.text ?? ""),
        company: companySlug
          .replace(/-/g, " ")
          .replace(/\b\w/g, (l: string) => l.toUpperCase()),
        location: sanitiseText(data.categories?.location ?? ""),
        description: truncateDescription(rawDescription),
        requirements: reqList
          ? (reqList.content ?? "")
              .split(/<li>|<\/li>|\n/)
              .map((s: string) => sanitiseText(s.replace(/<[^>]*>/g, "")))
              .filter((s: string) => s.length > 5)
              .slice(0, 12)
          : extractRequirements(rawDescription),
        skills: extractSkills(rawDescription),
        job_type: normaliseJobType(data.categories?.commitment ?? ""),
        is_remote: detectRemote(
          rawDescription,
          data.categories?.location ?? "",
        ),
      };
    } catch {
      // API failed — fall through to generic HTML scraping
    }
  }

  return scrapeGeneric(url);
}

// ---------------------------------------------------------------------------
// LinkedIn — cannot be scraped; return informative stub
// ---------------------------------------------------------------------------
async function scrapeLinkedIn(_url: string): Promise<Partial<ScrapedJob>> {
  return {
    title: "",
    company: "",
    location: "",
    description:
      "LinkedIn jobs cannot be auto-scraped due to their anti-bot restrictions. Please enter the details manually.",
    requirements: [],
    skills: [],
    job_type: "full_time",
    is_remote: false,
  };
}

// ---------------------------------------------------------------------------
// Ashby
// ---------------------------------------------------------------------------
async function scrapeAshby(url: string): Promise<Partial<ScrapedJob>> {
  const response = await fetchWithRetry(url);
  const $ = cheerio.load(response.data);

  const title = sanitiseText(
    $("h1, [data-testid='job-title']").first().text(),
  );
  const location = sanitiseText(
    $("[data-testid='job-location'], .ashby-job-posting-location")
      .first()
      .text(),
  );
  const rawDescription =
    $(".ashby-job-posting-description, article, main").first().text() || "";

  return {
    title,
    company: "",
    location,
    description: truncateDescription(rawDescription),
    requirements: extractRequirements(rawDescription),
    skills: extractSkills(rawDescription),
    job_type: normaliseJobType(rawDescription),
    is_remote: detectRemote(rawDescription, location),
  };
}

// ---------------------------------------------------------------------------
// Generic fallback — tries structured data first, then common selectors
// ---------------------------------------------------------------------------
async function scrapeGeneric(url: string): Promise<Partial<ScrapedJob>> {
  const response = await fetchWithRetry(url);
  const $ = cheerio.load(response.data);

  // 1. Try JSON-LD structured data (most reliable when present)
  const jsonLd = tryJsonLd($);
  if (jsonLd) return jsonLd;

  // 2. Fall back to heuristic selectors
  const title = sanitiseText(
    $("h1").first().text() ||
      $('meta[property="og:title"]').attr("content") ||
      $("title").text() ||
      "",
  );

  const rawDescription =
    $("article, main, .job-description, .description, [role='main']")
      .first()
      .text() ||
    $('meta[property="og:description"]').attr("content") ||
    $('meta[name="description"]').attr("content") ||
    "";

  const company = sanitiseText(
    $('[class*="company"], [data-company]').first().text() ||
      $('meta[property="og:site_name"]').attr("content") ||
      "",
  );

  const location = sanitiseText(
    $('[class*="location"], [data-location]').first().text() || "",
  );

  const description = truncateDescription(rawDescription);

  return {
    title,
    company,
    location,
    description,
    requirements: extractRequirements(rawDescription),
    skills: extractSkills(rawDescription),
    job_type: normaliseJobType(rawDescription),
    is_remote: detectRemote(rawDescription, location),
  };
}

// ---------------------------------------------------------------------------
// JSON-LD extraction (schema.org/JobPosting)
// ---------------------------------------------------------------------------
function tryJsonLd(
  $: cheerio.CheerioAPI,
): Partial<ScrapedJob> | null {
  try {
    const scripts = $('script[type="application/ld+json"]');
    for (let i = 0; i < scripts.length; i++) {
      const raw = $(scripts[i]).html();
      if (!raw) continue;

      const data = JSON.parse(raw);
      const posting = Array.isArray(data)
        ? data.find((d) => d["@type"] === "JobPosting")
        : data["@type"] === "JobPosting"
          ? data
          : null;

      if (!posting) continue;

      const rawDescription = (
        posting.description ?? ""
      ).replace(/<[^>]*>/g, " ");

      return {
        title: sanitiseText(posting.title ?? ""),
        company: sanitiseText(
          typeof posting.hiringOrganization === "string"
            ? posting.hiringOrganization
            : posting.hiringOrganization?.name ?? "",
        ),
        location: sanitiseText(
          typeof posting.jobLocation === "string"
            ? posting.jobLocation
            : posting.jobLocation?.address?.addressLocality ?? "",
        ),
        description: truncateDescription(rawDescription),
        requirements: extractRequirements(rawDescription),
        skills: extractSkills(rawDescription),
        job_type: normaliseJobType(posting.employmentType ?? ""),
        is_remote: detectRemote(
          rawDescription,
          posting.jobLocationType ?? "",
        ),
      };
    }
  } catch {
    // JSON-LD parsing failed — not critical
  }
  return null;
}
