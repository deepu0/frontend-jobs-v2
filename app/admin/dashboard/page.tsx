"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Loader2,
  User,
  Clock,
  CheckCircle2,
  Filter,
  Menu,
  X as XIcon,
  ChevronLeft
} from "lucide-react";
import { supabase } from "@/lib/supabase";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  skills: string[];
  link: string;
  job_type: string;
  is_remote: boolean;
  submitter_email: string;
  submitter_name: string;
  submission_method: string;
  source_url: string;
  submitted_at: string;
  status: string;
}

export default function AdminDashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ pending: 0, published: 0, total: 0 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "auto" | "manual">("all");

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    // Fetch pending jobs
    const { data: jobsData, error: jobsError } = await supabase
      .from("jobs")
      .select("*")
      .eq("status", "pending")
      .order("submitted_at", { ascending: false });

    if (!jobsError && jobsData) {
      setJobs(jobsData);
    }

    // Fetch stats
    const { count: pending } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending");

    const { count: published } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true })
      .eq("status", "published");

    const { count: total } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true });

    setStats({
      pending: pending || 0,
      published: published || 0,
      total: total || 0,
    });

    setLoading(false);
  }



  const filteredJobs = jobs.filter((job) => {
    if (filter === "all") return true;
    return job.submission_method === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-lg sm:text-xl font-bold">
              <span className="sm:hidden">FJ</span>
              <span className="hidden sm:inline">Frontend Jobs</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              <span className="text-sm text-muted-foreground">Admin Dashboard</span>
              <Link href="/" className="text-sm font-medium text-primary hover:text-primary/90">
                View Site
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground"
            >
              {mobileMenuOpen ? <XIcon className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Nav */}
          <div className={`md:hidden overflow-hidden transition-all duration-200 ${mobileMenuOpen ? "max-h-32" : "max-h-0"}`}>
            <div className="py-3 border-t border-border space-y-1">
              <div className="px-4 py-2 text-sm text-muted-foreground">Admin Dashboard</div>
              <Link
                href="/"
                className="block px-4 py-2 text-primary hover:bg-secondary rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                View Site
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Stats */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-foreground">{stats.pending}</div>
              <div className="text-sm text-muted-foreground">Pending Review</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary">{stats.published}</div>
              <div className="text-sm text-muted-foreground">Published</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-foreground">{stats.total}</div>
              <div className="text-sm text-muted-foreground">Total Jobs</div>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-foreground">{jobs.length}</div>
              <div className="text-sm text-muted-foreground">In Queue</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Review Queue</h1>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="h-10 px-3 bg-card border border-border rounded-lg text-sm"
            >
              <option value="all">All Submissions</option>
              <option value="url_scrape">Auto-Extract</option>
              <option value="manual">Manual</option>
            </select>
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="text-center py-20 bg-card border border-border rounded-xl">
            <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">All caught up!</h3>
            <p className="text-muted-foreground">No pending jobs to review</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <Link
                key={job.id}
                href={`/admin/jobs/${job.id}`}
                className="block bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-md group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <span className="text-lg font-bold group-hover:text-primary transition-colors">
                          {job.company.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {job.title}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                          {job.company} • {job.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {job.submitter_name || job.submitter_email || 'Anonymous'}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(job.submitted_at).toLocaleDateString()}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs ${job.submission_method === 'url_scrape'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-secondary text-muted-foreground'
                        }`}>
                        {job.submission_method === 'url_scrape' ? 'Auto' : 'Manual'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="p-2 text-muted-foreground group-hover:text-primary transition-colors">
                      <ChevronLeft className="h-5 w-5 rotate-180" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
