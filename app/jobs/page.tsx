import { MapPin, Building2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

import Navbar from "../components/Navbar";
import SearchInput from "../components/SearchInput";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "All Frontend Jobs",
  description: "Browse 100+ Frontend Developer jobs at top product companies in India. React, Vue, Angular positions updated daily.",
  keywords: ["frontend jobs india", "react developer jobs", "vue jobs", "angular jobs", "bangalore jobs", "remote frontend jobs"],
  alternates: {
    canonical: "/jobs",
  },
  openGraph: {
    title: "All Frontend Jobs | Frontend Jobs India",
    description: "Browse 100+ Frontend Developer jobs at top product companies in India.",
    type: "website",
    images: [{
      url: "/og-image.svg",
      width: 1200,
      height: 630,
      alt: "Frontend Jobs - Browse All Positions"
    }]
  }
};

import { createClient } from "@/lib/supabase/server";

async function getJobs(query?: string) {
  const supabase = await createClient();
  let supabaseQuery = supabase
    .from("jobs")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(50);

  if (query) {
    // Search in title, company, and skills array
    supabaseQuery = supabaseQuery.or(`title.ilike.%${query}%,company.ilike.%${query}%,skills.cs.{${query}}`);
  }

  const { data: jobs, error } = await supabaseQuery;

  if (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }

  return jobs || [];
}

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const jobs = await getJobs(q);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-[64px] z-10">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-4">All Frontend Jobs</h1>
              <p className="text-muted-foreground">
                {jobs.length} {jobs.length === 1 ? 'position' : 'positions'} found
                {q && <span> for "<strong>{q}</strong>"</span>}
              </p>
            </div>

            {/* Search */}
            <div className="w-full max-w-xl">
              <Suspense fallback={<div className="h-12 w-full bg-secondary animate-pulse rounded-xl" />}>
                <SearchInput />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Job List */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {jobs.length === 0 ? (
          <div className="text-center py-20">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No jobs found</h3>
            <p className="text-muted-foreground">Check back later for new opportunities</p>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job: any) => (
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
                        <h2 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors"
                        >
                          {job.title}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {job.company}
                        </p>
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
