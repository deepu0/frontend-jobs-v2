import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Search, MapPin, ExternalLink } from "lucide-react";
import { supabase } from "@/lib/supabase";
import Navbar from "../../components/Navbar";

// Valid filters for SEO
const VALID_FILTERS = ["react", "vue", "angular", "javascript", "typescript", "bangalore", "mumbai", "delhi", "hyderabad", "remote", "full-time", "contract"];

// SEO metadata for each filter
const FILTER_METADATA: Record<string, { title: string; description: string; keywords: string[] }> = {
  react: {
    title: "React Developer Jobs in India",
    description: "Find 50+ React Developer jobs at top product companies. Frontend, Full-stack, and Senior React positions.",
    keywords: ["react jobs", "react developer", "react js jobs india", "senior react developer"]
  },
  vue: {
    title: "Vue.js Developer Jobs in India", 
    description: "Discover Vue.js jobs at startups and product companies. Vue 3, Nuxt.js positions available.",
    keywords: ["vue jobs", "vue js developer", "vuejs jobs india", "nuxt js jobs"]
  },
  angular: {
    title: "Angular Developer Jobs in India",
    description: "Find Angular Developer positions. Angular 12+, TypeScript roles at top companies.",
    keywords: ["angular jobs", "angular developer", "angular jobs india", "typescript angular"]
  },
  javascript: {
    title: "JavaScript Developer Jobs in India",
    description: "Pure JavaScript jobs. ES6+, Vanilla JS positions at product companies.",
    keywords: ["javascript jobs", "js developer", "vanilla javascript jobs", "es6 jobs"]
  },
  typescript: {
    title: "TypeScript Developer Jobs in India", 
    description: "TypeScript focused roles. TS + React/Angular positions at top companies.",
    keywords: ["typescript jobs", "ts developer", "typescript react jobs"]
  },
  bangalore: {
    title: "Frontend Jobs in Bangalore",
    description: "100+ Frontend Developer jobs in Bangalore. React, Vue, Angular positions at unicorns.",
    keywords: ["frontend jobs bangalore", "react developer bangalore", "bangalore tech jobs"]
  },
  mumbai: {
    title: "Frontend Jobs in Mumbai",
    description: "Frontend Developer jobs in Mumbai. Product companies and startups hiring.",
    keywords: ["frontend jobs mumbai", "react developer mumbai", "mumbai tech jobs"]
  },
  delhi: {
    title: "Frontend Jobs in Delhi NCR",
    description: "Frontend Developer jobs in Delhi, Gurgaon, Noida. Top companies hiring.",
    keywords: ["frontend jobs delhi", "react developer delhi", "delhi ncr tech jobs"]
  },
  hyderabad: {
    title: "Frontend Jobs in Hyderabad",
    description: "Frontend Developer jobs in Hyderabad. Product companies and startups.",
    keywords: ["frontend jobs hyderabad", "react developer hyderabad"]
  },
  remote: {
    title: "Remote Frontend Jobs India",
    description: "Work from anywhere! Remote Frontend Developer jobs at Indian and global companies.",
    keywords: ["remote frontend jobs", "work from home developer", "remote react jobs india"]
  },
  "full-time": {
    title: "Full-Time Frontend Jobs",
    description: "Full-time Frontend Developer positions. Permanent roles with benefits.",
    keywords: ["full time frontend jobs", "permanent developer jobs"]
  },
  contract: {
    title: "Contract Frontend Jobs",
    description: "Contract and freelance Frontend Developer jobs. Short-term and long-term projects.",
    keywords: ["contract developer jobs", "freelance frontend", "contract react jobs"]
  }
};

interface Props {
  params: Promise<{ filter: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { filter } = await params;
  const metadata = FILTER_METADATA[filter.toLowerCase()];
  
  if (!metadata) {
    return {
      title: "Jobs Not Found | Frontend Jobs India"
    };
  }

  return {
    title: `${metadata.title} | Frontend Jobs India`,
    description: metadata.description,
    keywords: metadata.keywords,
    alternates: {
      canonical: `/jobs/${filter}`,
    },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      type: "website",
      images: [{
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: metadata.title
      }]
    }
  };
}

export async function generateStaticParams() {
  return VALID_FILTERS.map(filter => ({
    filter: filter,
  }));
}

async function getFilteredJobs(filter: string) {
  const filterLower = filter.toLowerCase();
  
  let query = supabase
    .from("jobs")
    .select("*")
    .eq("status", "published");

  // Skill filter
  if (["react", "vue", "angular", "javascript", "typescript"].includes(filterLower)) {
    query = query.or(`skills.cs.{${filterLower}},title.ilike.%${filterLower}%,description.ilike.%${filterLower}%`);
  }
  
  // Location filter
  if (["bangalore", "mumbai", "delhi", "hyderabad"].includes(filterLower)) {
    query = query.ilike("location", `%${filterLower}%`);
  }
  
  // Remote filter
  if (filterLower === "remote") {
    query = query.eq("is_remote", true);
  }
  
  // Job type filter
  if (filterLower === "full-time") {
    query = query.eq("job_type", "full_time");
  }
  if (filterLower === "contract") {
    query = query.eq("job_type", "contract");
  }

  const { data: jobs, error } = await query.order("published_at", { ascending: false });

  if (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }

  return jobs || [];
}

export default async function FilteredJobsPage({ params }: Props) {
  const { filter } = await params;
  
  if (!VALID_FILTERS.includes(filter.toLowerCase())) {
    notFound();
  }

  const jobs = await getFilteredJobs(filter);
  const metadata = FILTER_METADATA[filter.toLowerCase()];

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {metadata.title}
          </h1>
          <p className="text-muted-foreground">
            {jobs.length} {jobs.length === 1 ? "position" : "positions"} available
          </p>

          {/* Filter Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {VALID_FILTERS.slice(0, 8).map((f) => (
              <Link
                key={f}
                href={`/jobs/${f}`}
                className={`px-3 py-1 rounded-full text-sm capitalize ${
                  f === filter.toLowerCase()
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.replace("-", " ")}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Job List */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {jobs.length === 0 ? (
          <div className="text-center py-20">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No jobs found</h3>
            <p className="text-muted-foreground">Try a different filter or browse all jobs</p>
            <Link 
              href="/jobs" 
              className="inline-block mt-4 text-primary hover:underline"
            >
              View all jobs →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="job-card group bg-card border border-border rounded-xl p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                        <span className="text-lg font-bold text-foreground">
                          {job.company.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {job.title}
                        </h2>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="px-2 py-1 bg-secondary rounded text-xs">
                        {job.job_type}
                      </span>
                      {job.is_remote && (
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                          Remote
                        </span>
                      )}
                    </div>

                    {job.skills && job.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {job.skills.slice(0, 5).map((skill: string) => (
                          <span
                            key={skill}
                            className="px-2 py-1 bg-secondary/50 text-muted-foreground rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link
                    href={job.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
                  >
                    Apply
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
