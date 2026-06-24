import { Search, Code2, ArrowRight, Briefcase, MapPin, Users } from "lucide-react";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import JobCard from "./components/JobCard";
import { MOCK_JOBS, CATEGORIES } from "@/lib/mock-data";

export default function Home() {
  const featuredJobs = MOCK_JOBS.slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-hero py-16 sm:py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm mb-6 animate-fade-in-up">
            <Briefcase className="h-3.5 w-3.5" />
            <span>100+ active frontend positions in India</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-5 animate-fade-in-up stagger-1">
            Find your next{" "}
            <span className="gradient-text">Frontend</span>{" "}
            job in India
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Discover React, Vue, Angular, and JavaScript jobs at leading product companies. Updated daily.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8 animate-fade-in-up stagger-3">
            <form action="/jobs" method="GET">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search by title, company, or skills..."
                  className="w-full h-14 pl-12 pr-32 bg-white border border-border rounded-xl text-foreground placeholder:text-muted-foreground shadow-sm focus:shadow-md transition-shadow"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 px-6 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Quick category tags */}
          <div className="flex flex-wrap justify-center gap-2 animate-fade-in-up stagger-4">
            <span className="text-sm text-muted-foreground mr-1">Popular:</span>
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                href={`/jobs?skill=${cat.slug}`}
                className="px-3 py-1 bg-white border border-border rounded-full text-sm text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs text-muted-foreground mb-6 uppercase tracking-widest">
            Jobs from top companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {["Google", "Flipkart", "Razorpay", "Swiggy", "CRED", "Zerodha", "Postman", "PhonePe"].map(
              (company) => (
                <span
                  key={company}
                  className="text-base md:text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Latest Jobs</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Fresh opportunities from top companies
              </p>
            </div>
            <Link
              href="/jobs"
              className="flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-medium rounded-xl btn-glow hover:bg-primary/90 transition-all"
            >
              Browse All Jobs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-16 px-4 bg-muted/30 border-y border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground text-center mb-2">
            Browse by Category
          </h2>
          <p className="text-sm text-muted-foreground text-center mb-8">
            Find jobs by your preferred framework or technology
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/jobs?skill=${cat.slug}`}
                className="flex items-center justify-between p-4 bg-white border border-border rounded-xl hover:border-primary/40 hover:shadow-sm transition-all group"
              >
                <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </span>
                <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
                  {cat.count}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Briefcase,
                num: "100+",
                label: "Active Jobs",
                desc: "Updated daily",
              },
              {
                icon: Users,
                num: "40+",
                label: "Top Companies",
                desc: "Product companies & startups",
              },
              {
                icon: MapPin,
                num: "8+",
                label: "Cities",
                desc: "Including remote positions",
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-xl bg-white border border-border hover:border-primary/30 transition-all"
              >
                <stat.icon className="h-6 w-6 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stat.num}
                </div>
                <div className="text-sm font-medium text-foreground">
                  {stat.label}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {stat.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-muted/30 border-t border-border">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {[
              {
                q: "What types of frontend jobs are listed?",
                a: "We list React, Vue, Angular, JavaScript, TypeScript, Next.js, and React Native roles at product companies across India.",
              },
              {
                q: "Are these jobs remote or onsite?",
                a: "We have both remote and onsite positions across India — Bangalore, Mumbai, Delhi, Hyderabad, Chennai, and remote-first companies.",
              },
              {
                q: "How often are jobs updated?",
                a: "Our job listings are updated daily with new openings from 40+ top product companies.",
              },
              {
                q: "Is it free to use?",
                a: "Yes, completely free for job seekers. Browse and apply directly to company career pages.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="bg-white border border-border rounded-xl p-5 hover:border-primary/30 transition-all"
              >
                <h3 className="font-semibold text-foreground mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
