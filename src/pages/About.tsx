import { Link } from "react-router-dom";
import { Seo } from "@/components/layout/Seo";
import { PageHeader, SectionHeading } from "@/components/site/PageHeader";
import { DraftBadge, PhotoPlaceholder } from "@/components/site/Placeholder";
import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import { goals, site } from "@/content/site";

const About = () => (
  <>
    <Seo title="Our story and goals" description={`Why ${site.name} began and what we are working towards.`} />
    <PageHeader eyebrow="About us" title="Our story and goals" intro={`${site.name} means "friend of the trees". That is the whole idea: be a good friend to the trees around us, and they will look after us in return.`} />

    <section className="py-16 md:py-24">
      <div className="container grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-semibold">How we began</h2>
            <DraftBadge>Story to be written by the board</DraftBadge>
          </div>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>This is where the founding story goes: who started the organisation, in which year and place, and what moment made them act.</p>
            <p>A good founding story is short and specific. Name the place, the first planting, and the people who showed up. Visitors trust an organisation when they can picture where it started.</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <PhotoPlaceholder label="Founding or early planting photo" className="aspect-[4/5] rounded-2xl shadow-card" />
        </Reveal>
      </div>
    </section>

    <section className="bg-secondary py-16 md:py-24">
      <div className="container">
        <SectionHeading eyebrow="What we work towards" title="Our goals" intro={<>A first draft for the board to confirm. <DraftBadge className="ml-1 align-middle">Draft</DraftBadge></>} />
        <ol className="grid gap-5 sm:grid-cols-2">
          {goals.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.05}>
              <li className="flex h-full gap-5 rounded-2xl bg-background p-6 shadow-card">
                <span className="font-display text-4xl font-semibold text-leaf" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{g.title}</h3>
                  <p className="mt-1.5 text-muted-foreground">{g.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>

    <section className="py-16 md:py-24">
      <div className="container grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-semibold">Open about our work</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We will publish our registration details, annual reports and accounts here, so anyone can see who runs the organisation and how support is used.
          </p>
        </div>
        <div className="rounded-2xl border border-dashed border-primary/40 bg-secondary/60 p-6">
          <h3 className="text-lg font-semibold">Registration and reports</h3>
          <p className="mt-2 text-muted-foreground">{site.registration || "Registration type and certificates will be listed once confirmed."}</p>
          <Button asChild variant="outline" className="mt-5">
            <Link to="/team">Meet the board</Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default About;
