import { Link } from "@tanstack/react-router";

import { project } from "@/lib/report-data";

const linkClass =
  "border-b-2 border-transparent px-1 py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:border-fake data-[status=active]:text-foreground";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <svg viewBox="0 0 64 64" className="size-7 shrink-0" aria-hidden="true">
            <rect width="64" height="64" rx="10" className="fill-foreground" />
            <circle cx="28" cy="28" r="13" fill="none" strokeWidth="5" className="stroke-background" />
            <path d="M38 38l12 12" strokeWidth="6" strokeLinecap="round" className="stroke-fake" />
          </svg>
          <span className="font-display text-2xl font-semibold tracking-tight">Khabar Lens</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-4" aria-label="Main">
          <Link to="/" className={linkClass} activeOptions={{ exact: true }}>
            Checker
          </Link>
          <Link to="/results" className={linkClass}>
            Results
          </Link>
          <Link to="/method" className={linkClass}>
            How it works
          </Link>
          <Link to="/report" className={linkClass}>
            Report
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl space-y-1 px-4 py-8 text-sm text-muted-foreground sm:px-6">
        <p>
          A B.Tech project by {project.author}, supervised by {project.supervisor}.
        </p>
        <p>{project.institute}</p>
        <p className="pt-2 font-mono text-xs">
          Results are probability estimates from a statistical classifier. They do not replace
          fact-checking.
        </p>
      </div>
    </footer>
  );
}
