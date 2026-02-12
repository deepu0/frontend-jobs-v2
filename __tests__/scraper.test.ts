import { describe, it, expect } from "@jest/globals";
import {
  extractSkills,
  extractRequirements,
} from "../lib/scraper/parsers";
import {
  sanitiseText,
  truncateDescription,
  normaliseJobType,
  detectRemote,
} from "../lib/scraper/parsers";
import { validateUrl } from "../lib/scraper/http";
import { detectATSType } from "../lib/scraper/providers";

// ---------------------------------------------------------------------------
// extractSkills
// ---------------------------------------------------------------------------
describe("extractSkills", () => {
  it("extracts known skills from text", () => {
    const text = "We use React, TypeScript, and Tailwind CSS daily.";
    const skills = extractSkills(text);
    expect(skills).toContain("react");
    expect(skills).toContain("typescript");
    expect(skills).toContain("tailwind");
  });

  it("returns empty array for empty input", () => {
    expect(extractSkills("")).toEqual([]);
  });

  it("does not duplicate skills", () => {
    const text = "React React React";
    const skills = extractSkills(text);
    const reactCount = skills.filter((s) => s === "react").length;
    expect(reactCount).toBeLessThanOrEqual(1);
  });

  it("caps at MAX_SKILLS", () => {
    const text =
      "react vue angular svelte next.js nuxt gatsby remix astro solid.js javascript typescript python go rust java ruby php swift kotlin";
    const skills = extractSkills(text);
    expect(skills.length).toBeLessThanOrEqual(15);
  });
});

// ---------------------------------------------------------------------------
// extractRequirements
// ---------------------------------------------------------------------------
describe("extractRequirements", () => {
  it("extracts bullet-pointed requirements", () => {
    const text = [
      "Requirements:",
      "• 3+ years of experience with React",
      "• Strong TypeScript skills",
      "• Experience with REST APIs",
      "",
      "Benefits:",
      "• Health insurance",
    ].join("\n");

    const reqs = extractRequirements(text);
    expect(reqs.length).toBe(3);
    expect(reqs[0]).toContain("3+ years");
  });

  it("handles dash bullets", () => {
    const text = [
      "Qualifications",
      "- Bachelor's degree in CS",
      "- 5 years experience",
    ].join("\n");

    const reqs = extractRequirements(text);
    expect(reqs.length).toBe(2);
  });

  it("returns empty for no requirements section", () => {
    expect(extractRequirements("Just a plain description")).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// sanitiseText / truncateDescription
// ---------------------------------------------------------------------------
describe("sanitiseText", () => {
  it("strips control characters", () => {
    expect(sanitiseText("hello\x00world")).toBe("hello world");
  });

  it("collapses whitespace", () => {
    expect(sanitiseText("  too   many   spaces  ")).toBe("too many spaces");
  });
});

describe("truncateDescription", () => {
  it("truncates long text with ellipsis", () => {
    const long = "a".repeat(10_000);
    const result = truncateDescription(long);
    expect(result.length).toBeLessThanOrEqual(5_000);
    expect(result.endsWith("…")).toBe(true);
  });

  it("leaves short text unchanged", () => {
    expect(truncateDescription("short")).toBe("short");
  });
});

// ---------------------------------------------------------------------------
// normaliseJobType
// ---------------------------------------------------------------------------
describe("normaliseJobType", () => {
  it("normalises common variants", () => {
    expect(normaliseJobType("Full-Time")).toBe("full_time");
    expect(normaliseJobType("part time")).toBe("part_time");
    expect(normaliseJobType("Contract")).toBe("contract");
    expect(normaliseJobType("Internship")).toBe("internship");
  });

  it("defaults to full_time for unknown", () => {
    expect(normaliseJobType("")).toBe("full_time");
    expect(normaliseJobType("something weird")).toBe("full_time");
  });
});

// ---------------------------------------------------------------------------
// detectRemote
// ---------------------------------------------------------------------------
describe("detectRemote", () => {
  it("detects remote keywords", () => {
    expect(detectRemote("This is a fully remote position")).toBe(true);
    expect(detectRemote("Work from home available")).toBe(true);
    expect(detectRemote("", "Remote, US")).toBe(true);
  });

  it("returns false for on-site", () => {
    expect(detectRemote("On-site in San Francisco")).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// validateUrl
// ---------------------------------------------------------------------------
describe("validateUrl", () => {
  it("accepts valid https URLs", () => {
    expect(() => validateUrl("https://example.com/job/123")).not.toThrow();
  });

  it("rejects non-URL strings", () => {
    expect(() => validateUrl("not-a-url")).toThrow("Invalid URL");
  });

  it("blocks SSRF against localhost", () => {
    expect(() => validateUrl("http://localhost:3000/admin")).toThrow(
      "Blocked domain",
    );
  });

  it("blocks SSRF against AWS metadata", () => {
    expect(() =>
      validateUrl("http://169.254.169.254/latest/meta-data/"),
    ).toThrow("Blocked domain");
  });

  it("rejects non-http protocols", () => {
    expect(() => validateUrl("ftp://example.com")).toThrow(
      "Disallowed protocol",
    );
    expect(() => validateUrl("file:///etc/passwd")).toThrow(
      "Disallowed protocol",
    );
  });
});

// ---------------------------------------------------------------------------
// detectATSType
// ---------------------------------------------------------------------------
describe("detectATSType", () => {
  it("detects Greenhouse", () => {
    expect(
      detectATSType("https://boards.greenhouse.io/company/jobs/123"),
    ).toBe("greenhouse");
  });

  it("detects Lever", () => {
    expect(detectATSType("https://jobs.lever.co/company/abc-123")).toBe(
      "lever",
    );
  });

  it("detects LinkedIn", () => {
    expect(
      detectATSType("https://www.linkedin.com/jobs/view/123456"),
    ).toBe("linkedin");
  });

  it("detects Ashby", () => {
    expect(
      detectATSType("https://jobs.ashbyhq.com/company/abc-123"),
    ).toBe("ashby");
  });

  it("falls back to generic", () => {
    expect(detectATSType("https://careers.example.com/job/123")).toBe(
      "generic",
    );
  });
});
