import { Link } from "react-router-dom";
import { ArrowRight, HandHeart, Mail, Shovel } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/PageHeader";

const ways = [
  {
    icon: Shovel,
    title: "Volunteer",
    text: "Join a planting day, look after a site, or help run a school session.",
    to: "/get-involved#volunteer",
    cta: "Sign up to volunteer",
  },
  {
    icon: HandHeart,
    title: "Support our work",
    text: "Online giving is on its way. Until then, get in touch to support a planting.",
    to: "/get-involved#support",
    cta: "Ways to support",
  },
  {
    icon: Mail,
    title: "Partner with us",
    text: "Schools, resident groups and companies can plan a planting day with us.",
    to: "/contact",
    cta: "Talk to us",
  },
];

export const GetInvolved = () => (
  <section className="bg-secondary py-20 md:py-28">
    <div className="container">
      <SectionHeading align="center" eyebrow="Get involved" title="There is a place for you here" intro="Whatever time or skills you have, they can help a tree take root." />
      <div className="grid gap-6 md:grid-cols-3">
        {ways.map((way, i) => (
          <Reveal key={way.title} delay={i * 0.08}>
            <div className="flex h-full flex-col rounded-2xl bg-background p-7 shadow-card">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <way.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{way.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{way.text}</p>
              <Link to={way.to} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
                {way.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
