import { Mail, MapPin, Phone } from "lucide-react";
import { Seo } from "@/components/layout/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { DraftBadge } from "@/components/site/Placeholder";
import { site } from "@/content/site";

const details = [
  { icon: Mail, label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : undefined },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phone ? `tel:${site.phone}` : undefined },
  { icon: MapPin, label: "Address", value: site.address },
];

const Contact = () => (
  <>
    <Seo title="Contact us" description={`Get in touch with ${site.name}.`} />
    <PageHeader eyebrow="Contact" title="Let's talk" intro="Questions, ideas for a planting day, or a partnership in mind? Send us a note." />
    <section className="py-16 md:py-24">
      <div className="container grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <aside>
          <h2 className="text-2xl font-semibold">Reach us directly</h2>
          <ul className="mt-6 space-y-5">
            {details.map((d) => (
              <li key={d.label} className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <d.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">{d.label}</p>
                  {d.value ? (
                    d.href ? <a href={d.href} className="text-primary underline-offset-4 hover:underline">{d.value}</a> : <p className="text-muted-foreground">{d.value}</p>
                  ) : (
                    <DraftBadge className="mt-1">To be added</DraftBadge>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </aside>
        <div className="rounded-2xl border bg-card p-6 shadow-card md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  </>
);

export default Contact;
