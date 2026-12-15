import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { programs } from "@/content/site";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/PageHeader";
import { PhotoPlaceholder } from "@/components/site/Placeholder";
import { ProgramIcon } from "@/components/site/ProgramIcon";
import { Button } from "@/components/ui/button";

export const ProgramCards = () => (
  <div className="grid gap-6 md:grid-cols-3">
    {programs.map((program, i) => (
      <Reveal key={program.slug} delay={i * 0.08}>
        <Link
          to={`/programs/${program.slug}`}
          className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-shadow hover:shadow-pop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <PhotoPlaceholder label={`${program.title} photo`} className="aspect-[16/10]" />
          <div className="flex flex-1 flex-col p-6">
            <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-primary">
              <ProgramIcon name={program.icon} className="h-5 w-5" />
            </span>
            <h3 className="text-2xl font-semibold text-foreground">{program.title}</h3>
            <p className="mt-2 flex-1 text-muted-foreground">{program.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Learn more <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
        </Link>
      </Reveal>
    ))}
  </div>
);

export const Programs = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading eyebrow="Our work" title="Three programs, one goal" intro="Each program looks after trees and the people who care for them." />
        <Button asChild variant="outline" className="mb-10 self-start md:self-auto">
          <Link to="/programs">All programs</Link>
        </Button>
      </div>
      <ProgramCards />
    </div>
  </section>
);
