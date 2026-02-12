import { Search, Code2 } from "lucide-react";
import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section with Gradient */}
      <section className="relative pt-24 pb-16 px-4 bg-gradient-mesh overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm mb-8 animate-fade-in-up">
            <Code2 className="h-4 w-4" />
            <span>Now featuring 100+ active positions</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 animate-fade-in-up stagger-1">
            The largest job board for{" "}
            <span className="gradient-text">Frontend Developers</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in-up stagger-2">
            Discover the newest React, Vue, Angular, and JavaScript jobs at leading product companies in India.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12 animate-fade-in-up stagger-3">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by title, company, or skills..."
                className="w-full h-14 pl-12 pr-4 bg-card/80 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up stagger-4">
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center h-12 px-8 bg-primary text-primary-foreground font-semibold rounded-xl btn-glow hover:bg-primary/90 transition-all"
            >
              Browse All Jobs
            </Link>
            <Link
              href="/jobs/remote"
              className="inline-flex items-center justify-center h-12 px-8 bg-card border border-border text-foreground font-medium rounded-xl hover:border-primary/50 hover:bg-card/80 transition-all"
            >
              Remote Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 border-y border-border bg-card/30">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
            Trusted by talent from
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {["Google", "Microsoft", "Amazon", "Flipkart", "Swiggy", "Zerodha"].map((company) => (
              <span 
                key={company} 
                className="text-lg md:text-xl font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "40+", label: "Product Companies", desc: "Top Indian unicorns" },
              { num: "100+", label: "Active Jobs", desc: "Updated daily" },
              { num: "10k+", label: "Developers Helped", desc: "And growing" },
            ].map((stat, i) => (
              <div 
                key={i} 
                className="text-center p-8 rounded-2xl bg-card/50 border border-border hover:border-primary/30 transition-all group"
              >
                <div className="text-5xl md:text-6xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                  {stat.num}
                </div>
                <div className="text-lg font-semibold text-foreground mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Filters */}
      <section className="py-16 px-4 border-y border-border">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            Browse by Category
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { name: "React", href: "/jobs/react" },
              { name: "Vue.js", href: "/jobs/vue" },
              { name: "Angular", href: "/jobs/angular" },
              { name: "JavaScript", href: "/jobs/javascript" },
              { name: "TypeScript", href: "/jobs/typescript" },
              { name: "Remote", href: "/jobs/remote" },
              { name: "Bangalore", href: "/jobs/bangalore" },
              { name: "Mumbai", href: "/jobs/mumbai" },
            ].map((filter) => (
              <Link
                key={filter.name}
                href={filter.href}
                className="px-6 py-3 bg-card border border-border rounded-full text-foreground hover:border-primary hover:bg-primary/5 transition-all"
              >
                {filter.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "What types of frontend jobs are listed?",
                a: "We list React, Vue, Angular, JavaScript, TypeScript, and UI Developer roles at product companies."
              },
              {
                q: "Are these jobs remote or onsite?",
                a: "We have both remote and onsite positions across India - Bangalore, Mumbai, Delhi, Hyderabad, and remote-first companies."
              },
              {
                q: "How often are jobs updated?",
                a: "Our scraper runs daily to find new openings from 40+ top product companies."
              },
              {
                q: "Is it free to use?",
                a: "Yes, completely free for job seekers. Browse and apply directly to company career pages."
              },
            ].map((faq, i) => (
              <div 
                key={i} 
                className="border border-border rounded-xl p-6 hover:border-primary/30 transition-all"
              >
                <h3 className="font-semibold text-foreground mb-2 text-lg">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border bg-card/30">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-primary font-mono">{'</>'}</span>
            <span className="text-xl font-bold">Frontend Jobs</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 Frontend Jobs India. All rights reserved.</p>
          <p className="mt-2 text-sm text-muted-foreground">Made with ❤️ for the Frontend community</p>
        </div>
      </footer>
    </div>
  );
}
