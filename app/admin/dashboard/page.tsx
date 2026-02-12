"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Check, 
  X, 
  ExternalLink, 
  Loader2, 
  Mail, 
  User, 
  Clock,
  FileText,
  Link as LinkIcon,
  AlertCircle,
  CheckCircle2,
  Filter,
  Menu,
  X as XIcon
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
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [reviewNotes, setReviewNotes] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [filter, setFilter] = useState<"all" | "auto" | "manual">("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  async function handleApprove(jobId: string) {
    setActionLoading(true);
    
    const { error } = await supabase
      .from("jobs")
      .update({
        status: "published",
        published_at: new Date().toISOString(),
        review_notes: reviewNotes,
      })
      .eq("id", jobId);

    if (!error) {
      setJobs(jobs.filter((j) => j.id !== jobId));
      setSelectedJob(null);
      setReviewNotes("");
      fetchData();
    }

    setActionLoading(false);
  }

  async function handleReject(jobId: string) {
    setActionLoading(true);
    
    const { error } = await supabase
      .from("jobs")
      .update({
        status: "rejected",
        review_notes: reviewNotes,
      })
      .eq("id", jobId);

    if (!error) {
      setJobs(jobs.filter((j) => j.id !== jobId));
      setSelectedJob(null);
      setReviewNotes("");
      fetchData();
    }

    setActionLoading(false);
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
              <div
                key={job.id}
                className={`bg-card border rounded-xl p-6 cursor-pointer transition-all ${
                  selectedJob?.id === job.id 
                    ? "border-primary ring-1 ring-primary" 
                    : "border-border hover:border-primary/50"
                }`}
                onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                        <span className="text-lg font-bold">{job.company.charAt(0)}</span>
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold">{job.title}</h2>
                        <p className="text-sm text-muted-foreground">
                          {job.company} • {job.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {job.submitter_name || job.submitter_email}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(job.submitted_at).toLocaleDateString()}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        job.submission_method === 'url_scrape' 
                          ? 'bg-primary/10 text-primary' 
                          : 'bg-secondary text-muted-foreground'
                      }`}>
                        {job.submission_method === 'url_scrape' ? 'Auto' : 'Manual'}
                      </span>
                    </div>

                    {selectedJob?.id === job.id && (
                      <div className="mt-6 space-y-4 border-t border-border pt-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <FileText className="h-4 w-4 text-primary" />
                              Description
                            </h4>
                            <div className="text-sm text-muted-foreground bg-secondary/50 rounded-lg p-4 max-h-40 overflow-y-auto">
                              {job.description}
                            </div>
                          </div>
                          
                          <div>
                            <h4 className="font-medium mb-2">Requirements</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {job.requirements?.map((req, i) => (
                                <li key={i}>• {req}</li>
                              )) || <li>No requirements listed</li>}
                            </ul>
                          </div>
                        </div>

                        {job.skills?.length > 0 && (
                          <div>
                            <h4 className="font-medium mb-2">Skills</h4>
                            <div className="flex flex-wrap gap-2">
                              {job.skills.map((skill) => (
                                <span key={skill} className="px-2 py-1 bg-secondary rounded text-xs">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {job.source_url && (
                          <div>
                            <Link 
                              href={job.source_url} 
                              target="_blank"
                              className="text-sm text-primary hover:underline flex items-center gap-1"
                            >
                              <LinkIcon className="h-3 w-3" />
                              View Original Source
                            </Link>
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium mb-2">Review Notes (optional)</label>
                          <textarea
                            value={reviewNotes}
                            onChange={(e) => setReviewNotes(e.target.value)}
                            placeholder="Add notes about this submission..."
                            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm resize-none"
                            rows={2}
                          />
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button
                            onClick={() => handleApprove(job.id)}
                            disabled={actionLoading}
                            className="flex-1 h-11 bg-primary text-primary-foreground rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                            Approve & Publish
                          </button>
                          
                          <button
                            onClick={() => handleReject(job.id)}
                            disabled={actionLoading}
                            className="flex-1 h-11 bg-destructive text-destructive-foreground rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {actionLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                            Reject
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={job.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
