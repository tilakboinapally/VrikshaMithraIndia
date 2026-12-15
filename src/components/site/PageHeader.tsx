import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export const PageHeader = ({ eyebrow, title, intro, children, className }: PageHeaderProps) => (
  <header className={cn("leaf-pattern border-b bg-secondary", className)}>
    <div className="container py-14 md:py-20">
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h1 className="max-w-3xl text-4xl font-semibold text-foreground md:text-5xl">{title}</h1>
      {intro && <div className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</div>}
      {children}
    </div>
  </header>
);

export const SectionHeading = ({
  eyebrow,
  title,
  intro,
  align = "left",
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
}) => (
  <div className={cn("mb-10 max-w-2xl", align === "center" && "mx-auto text-center")}>
    {eyebrow && <p className={cn("eyebrow mb-3", onDark && "text-lime")}>{eyebrow}</p>}
    <h2 className={cn("text-3xl font-semibold md:text-4xl", onDark ? "text-forest-foreground" : "text-foreground")}>{title}</h2>
    {intro && <p className={cn("mt-4 text-lg", onDark ? "text-forest-muted" : "text-muted-foreground")}>{intro}</p>}
  </div>
);
