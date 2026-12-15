import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { Seo } from "@/components/layout/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { DraftBadge, PhotoPlaceholder } from "@/components/site/Placeholder";
import { ProgramIcon } from "@/components/site/ProgramIcon";
import { Button } from "@/components/ui/button";
import { programs } from "@/content/site";
import NotFound from "@/pages/NotFound";

const ProgramDetail = () => {
  const { slug } = useParams();
  const program = programs.find((p) => p.slug === slug);
  if (!program) return <NotFound />;
  const others = programs.filter((p) => p.slug !== program.slug);

  return (
    <>
      <Seo title={program.title} description={program.summary} />
      <PageHeader eyebrow="Program" title={program.title} intro={program.summary}>
        <Link to="/programs" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All programs
        </Link>
      </PageHeader>

      <section className="py-16 md:py-24">
        <div className="container grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <PhotoPlaceholder label={`${program.title} photo`} className="aspect-[16/9] rounded-2xl shadow-card" />
            <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground">
              {program.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-dashed border-primary/40 bg-secondary/60 p-6">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-semibold">Where and how much</h2>
                <DraftBadge />
              </div>
              <p className="mt-2 text-muted-foreground">Sites, dates and verified results for this program will be added here.</p>
            </div>
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl bg-forest p-7 text-forest-foreground">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lime text-lime-foreground">
                <ProgramIcon name={program.icon} className="h-5 w-5" />
              </span>
              <h2 className="mt-5 text-2xl font-semibold">What this program does</h2>
              <ul className="mt-5 space-y-3">
                {program.activities.map((a) => (
                  <li key={a} className="flex gap-3 text-forest-muted">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="lime" className="mt-7 w-full">
                <Link to="/get-involved#volunteer">Volunteer for this program</Link>
              </Button>
            </div>
            <div className="rounded-2xl border p-6">
              <h2 className="text-lg font-semibold">Other programs</h2>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link to={`/programs/${o.slug}`} className="font-medium text-primary underline-offset-4 hover:underline">
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default ProgramDetail;
