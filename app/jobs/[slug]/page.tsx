import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  ExternalLink,
  ArrowLeft,
  Building2,
  Globe,
  Users,
  CheckCircle2,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import JobCard from "../../components/JobCard";
import { getJobBySlug, MOCK_JOBS } from "@/lib/mock-data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    return { title: "Job Not Found" };
  }

  return {
    title: `${job.title} at ${job.company}`,
    description: `${job.title} position at ${job.company} in ${job.location}. ${job.job_type}. Apply now.`,
    openGraph: {
      title: `${job.title} at ${job.company}`,
      description: `${job.title} position at ${job.company} in ${job.location}. ${job.job_type}.`,
      type: "website",
    },
  };
}

export async function generateStaticParams() {
  return MOCK_JOBS.map((job) => ({
    slug: job.slug,
  }));
}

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
    A: "bg-blue-500", B: "bg-green-500", C: "bg-purple-500",
    D: "bg-orange-500", F: "bg-indigo-500", G: "bg-emerald-500",
    I: "bg-cyan-500", M: "bg-sky-500", O: "bg-fuchsia-500",
    P: "bg-red-500", R: "bg-green-600", S: "bg-orange-600",
    Z: "bg-amber-600",
  };
  return colors[letter.toUpperCase()] || "bg-gray-500";
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  // Get related jobs (same company or similar skills)
  const relatedJobs = MOCK_JOBS.filter(
    (j) =>
      j.id !== job.id &&
      (j.company === job.company ||
        j.skills.some((s) => job.skills.includes(s)))
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all jobs
          </Link>
        </div>
      </div>

      {/* Job Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-start gap-5">
            <div
              className={`w-16 h-16 rounded-xl ${getLogoColor(
                job.company.charAt(0)
              )} flex items-center justify-center shrink-0`}
            >
              <span className="text-white font-bold text-2xl">
                {job.company.charAt(0)}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                {job.title}
              </h1>
              <p className="text-lg text-muted-foreground">{job.company}</p>

              <div className="flex flex-wrap items-center gap-4 mt-4">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Briefcase className="h-4 w-4" />
                  {job.job_type}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {getTimeAgo(job.posted_at)}
                </span>
                {job.salary && (
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4" />
                    {job.salary}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                {job.is_remote && <span className="tag tag-green">Remote</span>}
                <span className="tag tag-gray">{job.experience_level}</span>
                {job.skills.map((skill) => (
                  <span key={skill} className="tag tag-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Apply button */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a
              href={job.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-xl btn-glow hover:bg-primary/90 transition-all"
            >
              Apply Now
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <main className="flex-1 min-w-0 space-y-8">
            {/* Description */}
            <section className="bg-white border border-border rounded-xl p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                About the Role
              </h2>
              <div className="text-muted-foreground leading-relaxed whitespace-pre-line text-sm">
                {job.description}
              </div>
            </section>

            {/* Responsibilities */}
            {job.responsibilities && job.responsibilities.length > 0 && (
              <section className="bg-white border border-border rounded-xl p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Responsibilities
                </h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Requirements */}
            {job.requirements && job.requirements.length > 0 && (
              <section className="bg-white border border-border rounded-xl p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Requirements
                </h2>
                <ul className="space-y-3">
                  {job.requirements.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Benefits */}
            {job.benefits && job.benefits.length > 0 && (
              <section className="bg-white border border-border rounded-xl p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Benefits & Perks
                </h2>
                <ul className="space-y-3">
                  {job.benefits.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </main>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0 space-y-6">
            {/* Company Info */}
            <div className="bg-white border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                About {job.company}
              </h3>
              {job.company_description && (
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {job.company_description}
                </p>
              )}
              <div className="space-y-3">
                {job.company_website && (
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <a
                      href={job.company_website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      {job.company_website.replace("https://", "").replace("www.", "")}
                    </a>
                  </div>
                )}
                {job.company_size && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{job.company_size} employees</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
              </div>
            </div>

            {/* Apply CTA */}
            <div className="bg-white border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-2">
                Interested in this role?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Apply directly on the company&apos;s career page.
              </p>
              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-colors"
              >
                Apply Now
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>

        {/* Related Jobs */}
        {relatedJobs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Similar Jobs
            </h2>
            <div className="space-y-3">
              {relatedJobs.map((relJob) => (
                <JobCard key={relJob.id} job={relJob} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}
