import { Seo } from "@/components/layout/Seo";
import { PageHeader } from "@/components/site/PageHeader";

export type LegalSection = { heading: string; paragraphs: string[] };

/**
 * Shared layout for the policy pages. The wording is a starting draft and
 * must be reviewed by someone qualified before the site goes live.
 */
export const LegalPage = ({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) => (
  <>
    <Seo title={title} />
    <PageHeader eyebrow="Policies" title={title} intro={intro} />
    <section className="py-14 md:py-20">
      <div className="container max-w-3xl">
        <p role="note" className="mb-10 rounded-xl border border-dashed border-primary/50 bg-secondary p-4 text-sm">
          Draft for review. This page is a starting template and is not legal advice. Words in [square brackets] need to be filled in, and the whole page should be checked by a qualified adviser before publishing.
        </p>
        <div className="space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-2xl font-semibold">{s.heading}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted-foreground">Last updated: [date]</p>
      </div>
    </section>
  </>
);
