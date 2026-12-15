import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Marks content that is waiting for the real thing (a photo, a number, a
 * name). Visible on purpose so nothing invented is mistaken for fact.
 */
export const DraftBadge = ({ children = "To be confirmed", className }: { children?: React.ReactNode; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full border border-dashed border-primary/50 bg-secondary px-2.5 py-0.5 text-xs font-medium text-primary",
      className,
    )}
  >
    {children}
  </span>
);

type PhotoPlaceholderProps = {
  label?: string;
  className?: string;
  tone?: "light" | "dark";
};

export const PhotoPlaceholder = ({ label = "Photo coming soon", className, tone = "light" }: PhotoPlaceholderProps) => (
  <div
    role="img"
    aria-label={label}
    className={cn(
      "relative flex items-end overflow-hidden",
      tone === "light"
        ? "bg-gradient-to-br from-accent via-secondary to-background text-primary"
        : "bg-gradient-to-br from-primary to-forest text-forest-foreground",
      className,
    )}
  >
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <path d="M0 190 Q100 140 200 175 T400 160 V240 H0Z" fill="currentColor" opacity="0.10" />
      <path d="M0 215 Q120 180 240 205 T400 195 V240 H0Z" fill="currentColor" opacity="0.14" />
      <g fill="currentColor" opacity="0.22">
        <rect x="88" y="120" width="5" height="70" rx="2" />
        <circle cx="90" cy="112" r="26" />
        <rect x="298" y="132" width="4" height="52" rx="2" />
        <circle cx="300" cy="126" r="19" />
        <rect x="200" y="140" width="3" height="40" rx="1.5" />
        <circle cx="201" cy="134" r="14" />
      </g>
    </svg>
    <span className="relative m-3 inline-flex items-center gap-1.5 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur">
      <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
      {label}
    </span>
  </div>
);
