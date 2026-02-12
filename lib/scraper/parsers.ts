/**
 * Text extraction helpers — requirements, skills, sanitisation.
 */

import {
  SKILL_KEYWORDS,
  MAX_DESCRIPTION_LENGTH,
  MAX_SKILLS,
  MAX_REQUIREMENTS,
} from "./config";

// ---------------------------------------------------------------------------
// Sanitise free-text (strip control chars, collapse whitespace)
// ---------------------------------------------------------------------------
export function sanitiseText(raw: string): string {
  return raw
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "") // strip control chars
    .replace(/\s+/g, " ") // collapse whitespace
    .trim();
}

/** Truncate to a safe length for storage. */
export function truncateDescription(text: string): string {
  const clean = sanitiseText(text);
  if (clean.length <= MAX_DESCRIPTION_LENGTH) return clean;
  return clean.slice(0, MAX_DESCRIPTION_LENGTH - 1) + "…";
}

// ---------------------------------------------------------------------------
// Skill extraction (case-insensitive, word-boundary aware)
// ---------------------------------------------------------------------------
export function extractSkills(text: string): string[] {
  if (!text) return [];

  const lowerText = ` ${text.toLowerCase()} `;
  const found = new Set<string>();

  for (const skill of SKILL_KEYWORDS) {
    // Use word-boundary-like matching to avoid false positives
    // e.g. "react" should not match inside "reactive"
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?<=\\s|^|[,;/()\\[\\]])${escaped}(?=\\s|$|[,;/()\\[\\].!?])`, "i");
    if (re.test(lowerText)) {
      found.add(skill);
    }
    if (found.size >= MAX_SKILLS) break;
  }

  return Array.from(found);
}

// ---------------------------------------------------------------------------
// Requirement extraction (improved heuristic)
// ---------------------------------------------------------------------------
export function extractRequirements(text: string): string[] {
  if (!text) return [];

  const requirements: string[] = [];
  const lines = text.split(/\n|\r\n?/);

  let inSection = false;
  const sectionHeaders =
    /\b(requirements?|qualifications?|what you('ll)? (need|bring)|must.have|minimum|who you are)\b/i;
  const endSectionHeaders =
    /\b(benefits?|perks|about us|responsibilities|what we offer|nice.to.have|bonus|preferred)\b/i;
  const bulletPattern = /^\s*(?:[•\-\*\u2022\u2023\u25E6\u2043]|\d+[.)]\s)/;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    if (sectionHeaders.test(trimmed)) {
      inSection = true;
      continue;
    }

    if (inSection && endSectionHeaders.test(trimmed)) {
      inSection = false;
      continue;
    }

    if (inSection && bulletPattern.test(trimmed)) {
      const cleaned = trimmed
        .replace(/^\s*(?:[•\-\*\u2022\u2023\u25E6\u2043]|\d+[.)]\s)\s*/, "")
        .trim();
      if (cleaned.length > 5) {
        requirements.push(sanitiseText(cleaned));
      }
    }

    if (requirements.length >= MAX_REQUIREMENTS) break;
  }

  return requirements;
}

// ---------------------------------------------------------------------------
// Job type normalisation
// ---------------------------------------------------------------------------
const JOB_TYPE_MAP: Record<string, string> = {
  "full-time": "full_time",
  "full time": "full_time",
  fulltime: "full_time",
  "part-time": "part_time",
  "part time": "part_time",
  parttime: "part_time",
  contract: "contract",
  freelance: "contract",
  internship: "internship",
  intern: "internship",
};

export function normaliseJobType(raw: string): string {
  if (!raw) return "full_time";
  const lower = raw.toLowerCase().trim();
  for (const [pattern, normalised] of Object.entries(JOB_TYPE_MAP)) {
    if (lower.includes(pattern)) return normalised;
  }
  return "full_time";
}

// ---------------------------------------------------------------------------
// Remote detection
// ---------------------------------------------------------------------------
const REMOTE_PATTERNS =
  /\b(fully remote|remote[- ]first|remote[- ]friendly|work from (home|anywhere)|100% remote|remote position|remote role)\b/i;

export function detectRemote(text: string, location?: string): boolean {
  if (!text && !location) return false;
  const combined = `${text ?? ""} ${location ?? ""}`;
  return REMOTE_PATTERNS.test(combined) || combined.toLowerCase().includes("remote");
}
