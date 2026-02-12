import Link from "next/link";
import { MapPin, Clock, Briefcase, DollarSign } from "lucide-react";
import type { MockJob } from "@/lib/mock-data";

function getTimeAgo(dateStr: string): string {
  const now = new Date();
  const posted = new Date(dateStr);
  const diffMs = now.getTime() - posted.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 14) return "1 week ago";
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}

function getLogoColor(letter: string): string {
  const colors: Record<string, string> = {
    A: "bg-blue-500",
    B: "bg-green-500",
    C: "bg-purple-500",
    D: "bg-orange-500",
    E: "bg-pink-500",
    F: "bg-indigo-500",
    G: "bg-emerald-500",
    H: "bg-rose-500",
    I: "bg-cyan-500",
    J: "bg-amber-500",
    K: "bg-teal-500",
    L: "bg-violet-500",
    M: "bg-sky-500",
    N: "bg-lime-500",
    O: "bg-fuchsia-500",
    P: "bg-red-500",
    Q: "bg-blue-600",
    R: "bg-green-600",
    S: "bg-orange-600",
    T: "bg-purple-600",
    U: "bg-pink-600",
    V: "bg-indigo-600",
    W: "bg-emerald-600",
    X: "bg-rose-600",
    Y: "bg-cyan-600",
    Z: "bg-amber-600",
  };
  return colors[letter.toUpperCase()] || "bg-gray-500";
}

interface JobCardProps {
  job: MockJob;
  featured?: boolean;
}

export default function JobCard({ job, featured = false }: JobCardProps) {
  return (
    <Link href={`/jobs/${job.slug}`}>
      <div
        className={`job-card group bg-white border rounded-xl p-5 sm:p-6 cursor-pointer ${
          featured
            ? "border-primary/30 ring-1 ring-primary/10"
            : "border-border hover:border-primary/40"
        }`}
      >
        <div className="flex items-start gap-4">
          {/* Company Logo */}
          <div
            className={`w-12 h-12 rounded-xl ${getLogoColor(
              job.company.charAt(0)
            )} flex items-center justify-center shrink-0`}
          >
            <span className="text-white font-bold text-lg">
              {job.company.charAt(0)}
            </span>
          </div>

          {/* Job Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-base sm:text-lg truncate">
                  {job.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {job.company}
                </p>
              </div>

              {/* Posted time - desktop */}
              <span className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap shrink-0">
                <Clock className="h-3.5 w-3.5" />
                {getTimeAgo(job.posted_at)}
              </span>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                {job.location}
              </span>
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Briefcase className="h-3.5 w-3.5" />
                {job.job_type}
              </span>
              {job.salary && (
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <DollarSign className="h-3.5 w-3.5" />
                  {job.salary}
                </span>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {job.is_remote && (
                <span className="tag tag-green">Remote</span>
              )}
              <span className="tag tag-gray">{job.experience_level}</span>
              {job.skills.slice(0, 3).map((skill) => (
                <span key={skill} className="tag tag-primary">
                  {skill}
                </span>
              ))}
              {job.skills.length > 3 && (
                <span className="tag tag-gray">+{job.skills.length - 3}</span>
              )}
            </div>

            {/* Posted time - mobile */}
            <span className="sm:hidden flex items-center gap-1 text-xs text-muted-foreground mt-3">
              <Clock className="h-3.5 w-3.5" />
              {getTimeAgo(job.posted_at)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
