import { Building2, Search } from "lucide-react";
import { Metadata } from "next";
import { Suspense } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import JobCard from "../components/JobCard";
import FilterSidebar from "../components/FilterSidebar";
import SearchInput from "../components/SearchInput";
import { filterJobs, CATEGORIES } from "@/lib/mock-data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "All Frontend Jobs",
  description:
    "Browse 100+ Frontend Developer jobs at top product companies in India. React, Vue, Angular positions updated daily.",
  keywords: [
    "frontend jobs india",
    "react developer jobs",
    "vue jobs",
    "angular jobs",
    "bangalore jobs",
    "remote frontend jobs",
  ],
  alternates: {
    canonical: "/jobs",
  },
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    location?: string;
    experience?: string;
    jobType?: string;
    remote?: string;
    skill?: string;
  }>;
}) {
  const params = await searchParams;
  const jobs = filterJobs({
    query: params.q,
    location: params.location,
    experience: params.experience,
    jobType: params.jobType,
    isRemote: params.remote === "true",
    skill: params.skill,
  });

  const activeFilters = [
    params.q && `"${params.q}"`,
    params.location,
    params.experience,
    params.jobType,
    params.remote === "true" && "Remote",
    params.skill,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />

      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                Frontend Developer Jobs
              </h1>
              <p className="text-muted-foreground mt-1 text-sm">
                {jobs.length} {jobs.length === 1 ? "position" : "positions"} found
                {activeFilters.length > 0 && (
                  <span>
                    {" "}
                    for{" "}
                    <span className="font-medium text-foreground">
                      {activeFilters.join(", ")}
                    </span>
                  </span>
                )}
              </p>
            </div>

            <div className="w-full max-w-md">
              <Suspense
                fallback={
                  <div className="h-12 w-full bg-secondary animate-pulse rounded-xl" />
                }
              >
                <SearchInput />
              </Suspense>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mt-6">
            <Link
              href="/jobs"
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                !params.skill
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/jobs?skill=${cat.slug}`}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  params.skill === cat.slug
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <Suspense fallback={<div className="h-96 bg-white rounded-xl animate-pulse" />}>
              <FilterSidebar />
            </Suspense>
          </aside>

          {/* Job List */}
          <main className="flex-1 min-w-0">
            {jobs.length === 0 ? (
              <div className="text-center py-20 bg-white border border-border rounded-xl">
                <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  No jobs found
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Try adjusting your filters or search query
                </p>
                <Link
                  href="/jobs"
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                >
                  Clear all filters →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
