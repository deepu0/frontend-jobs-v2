import { NextRequest, NextResponse } from "next/server";
import {
  type ScrapedJob,
  detectATSType,
  getProvider,
  validateUrl,
} from "@/lib/scraper";

/**
 * POST /api/jobs/scrape
 *
 * Accepts `{ url: string }` and returns scraped job data.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body.url !== "string" || !body.url.trim()) {
      return NextResponse.json(
        { error: "URL is required" },
        { status: 400 },
      );
    }

    const url = body.url.trim();

    // Validate URL (also blocks SSRF against internal hosts)
    try {
      validateUrl(url);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Invalid URL format";
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const atsType = detectATSType(url);
    const scrape = getProvider(atsType);

    let scrapedData: Partial<ScrapedJob>;

    try {
      scrapedData = await scrape(url);
    } catch (scrapeError: unknown) {
      const msg =
        scrapeError instanceof Error ? scrapeError.message : String(scrapeError);
      console.error("[scraper] Scraping failed:", msg);

      return NextResponse.json(
        {
          error:
            "Could not extract job details automatically. Please use the manual form.",
          partial: true,
          data: {
            title: "",
            company: "",
            location: "",
            description: "",
            requirements: [],
            skills: [],
            job_type: "full_time",
            is_remote: false,
          },
        },
        { status: 200 },
      );
    }

    return NextResponse.json({
      success: true,
      data: scrapedData,
      ats: atsType,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("[scraper] API error:", msg);

    return NextResponse.json(
      { error: "Failed to scrape job details" },
      { status: 500 },
    );
  }
}
