import { Link } from "react-router-dom";
import { impactStats } from "@/content/site";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/PageHeader";

/**
 * Impact numbers. Values stay empty until the board verifies them, so the
 * section shows "Coming soon" instead of an invented figure.
 */
export const Stats = () => (
  <section className="bg-forest py-20 text-forest-foreground">
    <div className="container">
      <SectionHeading
        onDark
        eyebrow="Our impact"
        title="Numbers we can stand behind"
        intro="We will publish our results here once each figure is checked against our records."
      />
      <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {impactStats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.06}>
            <div className="h-full rounded-2xl border border-forest-foreground/10 bg-forest-foreground/[0.04] p-6">
              <dt className="text-sm text-forest-muted">{stat.label}</dt>
              <dd className="mt-3 font-display text-4xl font-semibold text-lime md:text-5xl">
                {stat.value || <span className="text-xl text-forest-muted md:text-3xl">Coming soon</span>}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
      <p className="mt-8 text-sm text-forest-muted">
        Want to see how we work? <Link to="/about" className="font-semibold text-lime underline-offset-4 hover:underline">Read our story and goals</Link>.
      </p>
    </div>
  </section>
);
