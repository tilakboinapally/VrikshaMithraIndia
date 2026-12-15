import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Programs } from "@/components/Programs";
import { GetInvolved } from "@/components/GetInvolved";
import { Seo } from "@/components/layout/Seo";
import { Reveal } from "@/components/site/Reveal";
import { PhotoPlaceholder } from "@/components/site/Placeholder";
import { Button } from "@/components/ui/button";
import { goals } from "@/content/site";

const Intro = () => (
  <section className="py-20 md:py-28">
    <div className="container grid items-center gap-12 lg:grid-cols-2">
      <Reveal>
        <PhotoPlaceholder label="Photo of our team in the field" className="aspect-[4/3] rounded-2xl shadow-card" />
      </Reveal>
      <Reveal delay={0.1}>
        <p className="eyebrow mb-3">Who we are</p>
        <h2 className="text-3xl font-semibold md:text-4xl">A community that plants, protects and cares</h2>
        <p className="mt-5 text-lg text-muted-foreground">
          We bring neighbours, students and volunteers together to plant native trees and look after them until they can stand on their own.
        </p>
        <ul className="mt-6 space-y-3">
          {goals.slice(0, 3).map((g) => (
            <li key={g.title} className="flex gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-lime-foreground">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>
                <strong className="font-semibold">{g.title}.</strong> <span className="text-muted-foreground">{g.text}</span>
              </span>
            </li>
          ))}
        </ul>
        <Button asChild variant="outline" className="mt-8">
          <Link to="/about">
            Our story and goals <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </Reveal>
    </div>
  </section>
);

const GalleryTeaser = () => (
  <section className="py-20 md:py-28">
    <div className="container">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-3">From the field</p>
          <h2 className="text-3xl font-semibold md:text-4xl">Moments from our planting days</h2>
        </div>
        <Button asChild variant="outline" className="self-start md:self-auto">
          <Link to="/gallery">Open the gallery</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        <PhotoPlaceholder className="col-span-2 row-span-2 aspect-square rounded-2xl md:aspect-auto" tone="dark" />
        <PhotoPlaceholder className="aspect-square rounded-2xl" />
        <PhotoPlaceholder className="aspect-square rounded-2xl" />
        <PhotoPlaceholder className="aspect-square rounded-2xl" />
        <PhotoPlaceholder className="aspect-square rounded-2xl" />
      </div>
    </div>
  </section>
);

const ClosingCta = () => (
  <section className="pb-20 md:pb-28">
    <div className="container">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground md:px-16 md:py-20">
        <div className="leaf-pattern absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold md:text-5xl">Ready to get your hands in the soil?</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-primary-foreground/85">Sign up and we will tell you about the next planting day near you.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="lime">
              <Link to="/get-involved#volunteer">Volunteer with us</Link>
            </Button>
            <Button asChild size="lg" variant="onDark">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Index = () => (
  <>
    <Seo />
    <Hero />
    <Intro />
    <Stats />
    <Programs />
    <GetInvolved />
    <GalleryTeaser />
    <ClosingCta />
  </>
);

export default Index;
