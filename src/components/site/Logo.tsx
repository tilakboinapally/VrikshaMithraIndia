import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { site } from "@/content/site";

/** Original leaf mark. Swap for the official logo when it is ready. */
export const LeafMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
    <circle cx="20" cy="20" r="20" fill="currentColor" opacity="0.12" />
    <path
      d="M20 31c0-8 2-14 9-19-8 0-14 4-15 11 3-3 6-5 9-6-4 3-6 8-6 14h3z"
      fill="currentColor"
    />
    <path d="M13 17c3 1 5 4 6 8-3-1-6-4-6-8z" fill="currentColor" opacity="0.6" />
  </svg>
);

export const Logo = ({ className, onDark = false }: { className?: string; onDark?: boolean }) => (
  <Link
    to="/"
    className={cn(
      "inline-flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className,
    )}
    aria-label={`${site.name} home`}
  >
    <LeafMark className={cn("h-9 w-9", onDark ? "text-lime" : "text-primary")} />
    <span className="flex flex-col leading-none">
      <span className={cn("font-display text-xl font-semibold", onDark ? "text-forest-foreground" : "text-foreground")}>
        {site.name}
      </span>
      <span className={cn("mt-1 text-[11px] font-medium uppercase tracking-[0.16em]", onDark ? "text-forest-muted" : "text-muted-foreground")}>
        {site.tagline}
      </span>
    </span>
  </Link>
);
