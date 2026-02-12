/**
 * Public API for the scraper module.
 *
 * Re-exports everything consumers need so they can import from
 * `@/lib/scraper` without reaching into internals.
 */

export { type ScrapedJob, type ATSType, detectATSType, getProvider } from "./providers";
export { validateUrl } from "./http";
export { extractSkills, extractRequirements } from "./parsers";
