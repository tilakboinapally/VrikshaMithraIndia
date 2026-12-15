import { Link } from "react-router-dom";
import { HandHeart } from "lucide-react";
import { Seo } from "@/components/layout/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { Button } from "@/components/ui/button";

const GetInvolvedPage = () => (
  <>
    <Seo title="Get involved" description="Volunteer at a planting day or find out how to support our work." />
    <PageHeader eyebrow="Get involved" title="Lend a hand, grow a forest" intro="Join a planting day, look after a site near you, or help us reach more people." />

    <section id="volunteer" className="scroll-mt-24 py-16 md:py-24">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow mb-3">Volunteer</p>
          <h2 className="text-3xl font-semibold md:text-4xl">Sign up to volunteer</h2>
          <p className="mt-4 text-lg text-muted-foreground">No experience needed. Tell us a little about yourself and we will invite you to the next activity near you.</p>
          <ul className="mt-6 space-y-2 text-muted-foreground">
            <li>Planting days usually take a few hours.</li>
            <li>We provide saplings and tools.</li>
            <li>Families and students are welcome.</li>
          </ul>
        </div>
        <div className="rounded-2xl border bg-card p-6 shadow-card md:p-8">
          <VolunteerForm />
        </div>
      </div>
    </section>

    <section id="support" className="scroll-mt-24 bg-secondary py-16 md:py-24">
      <div className="container grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <HandHeart className="h-7 w-7" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-3xl font-semibold">Support our work</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Online donations are coming soon, together with receipts for every gift. Until then, please contact us if you would like to support a planting.
          </p>
          <Button asChild className="mt-6">
            <Link to="/contact">Contact us about supporting</Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default GetInvolvedPage;
