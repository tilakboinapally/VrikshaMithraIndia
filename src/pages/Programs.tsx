import { Seo } from "@/components/layout/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { ProgramCards } from "@/components/Programs";

const ProgramsPage = () => (
  <>
    <Seo title="Our programs" description="Urban forestry, community engagement and biodiversity conservation." />
    <PageHeader eyebrow="Our work" title="Our programs" intro="Three ways we grow and protect tree cover, each with the community at its centre." />
    <section className="py-16 md:py-24">
      <div className="container">
        <ProgramCards />
      </div>
    </section>
  </>
);

export default ProgramsPage;
