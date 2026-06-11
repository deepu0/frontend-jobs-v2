# OnlyFrontendJobs v2

The largest curated job board for frontend developers in India. Auto-scraped, always fresh, zero noise.

**Live at [onlyfrontendjobs.com](https://onlyfrontendjobs.com)**

## Features

- **100+ Active Positions** — React, Vue, Angular, and JavaScript jobs at leading product companies
- **Auto-Scraping Pipeline** — Jobs are automatically scraped and deduplicated from multiple sources
- **Smart Search** — Filter by tech stack, company, location, experience level
- **SEO Optimized** — Sitemap, robots.txt, OpenGraph images, structured data
- **E2E Tested** — Playwright tests for critical job search flows
- **API Tested** — Jest unit tests for backend endpoints

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Database:** Supabase (PostgreSQL)
- **Styling:** Tailwind CSS
- **Testing:** Playwright (E2E) + Jest (Unit)
- **Deployment:** Vercel

## Getting Started

```bash
# Clone
git clone https://github.com/deepu0/frontend-jobs-v2.git
cd frontend-jobs-v2

# Install
npm install

# Set up env vars
# NEXT_PUBLIC_SUPABASE_URL=your_url
# NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

# Run
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Scripts

```bash
npm run dev        # Development server
npm run build      # Production build
npm run lint       # ESLint
npx playwright test  # E2E tests
npm test           # Unit tests
```

## Related

- [Frontend Junction](https://github.com/deepu0/frontend-junction) — Interview experiences and career resources
- [OnlyFrontendJobs v1](https://github.com/deepu0/frontend-jobs-india) — Previous version

## License

MIT © [Deepak Sharma](https://github.com/deepu0)
