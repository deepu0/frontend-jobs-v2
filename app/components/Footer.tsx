import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FJ</span>
              </div>
              <span className="text-lg font-bold text-foreground">Frontend Jobs</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The largest job board for Frontend Developers in India. Find your dream job at top product companies.
            </p>
          </div>

          {/* Job Categories */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm">Job Categories</h3>
            <ul className="space-y-2.5">
              {[
                { label: "React Jobs", href: "/jobs?skill=react" },
                { label: "Angular Jobs", href: "/jobs?skill=angular" },
                { label: "Vue.js Jobs", href: "/jobs?skill=vue" },
                { label: "TypeScript Jobs", href: "/jobs?skill=typescript" },
                { label: "JavaScript Jobs", href: "/jobs?skill=javascript" },
                { label: "Next.js Jobs", href: "/jobs?skill=nextjs" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm">Locations</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Bangalore", href: "/jobs?location=bangalore" },
                { label: "Mumbai", href: "/jobs?location=mumbai" },
                { label: "Hyderabad", href: "/jobs?location=hyderabad" },
                { label: "Delhi / Gurgaon", href: "/jobs?location=delhi" },
                { label: "Chennai", href: "/jobs?location=chennai" },
                { label: "Remote Jobs", href: "/jobs?remote=true" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 text-sm">Resources</h3>
            <ul className="space-y-2.5">
              {[
                { label: "Post a Job", href: "/post-job" },
                { label: "Browse All Jobs", href: "/jobs" },
                { label: "About Us", href: "#" },
                { label: "Contact", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Frontend Jobs India. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with ❤️ for the Frontend community in India
          </p>
        </div>
      </div>
    </footer>
  );
}
