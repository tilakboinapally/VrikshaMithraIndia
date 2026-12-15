import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { programs, site } from "@/content/site";

const columns = [
  {
    title: "About",
    links: [
      { label: "Our story and goals", to: "/about" },
      { label: "Board and team", to: "/team" },
      { label: "Photo gallery", to: "/gallery" },
    ],
  },
  {
    title: "Our work",
    links: [{ label: "All programs", to: "/programs" }, ...programs.map((p) => ({ label: p.title, to: `/programs/${p.slug}` }))],
  },
  {
    title: "Get involved",
    links: [
      { label: "Volunteer", to: "/get-involved#volunteer" },
      { label: "Support our work", to: "/get-involved#support" },
      { label: "Contact us", to: "/contact" },
    ],
  },
];

export const SiteFooter = () => (
  <footer className="bg-forest text-forest-foreground">
    <div className="container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div className="max-w-sm">
        <Logo onDark />
        <p className="mt-5 text-sm leading-relaxed text-forest-muted">{site.shortMission}</p>
        <ul className="mt-6 space-y-2 text-sm text-forest-muted">
          <li className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
            {site.email ? <a href={`mailto:${site.email}`} className="hover:text-forest-foreground">{site.email}</a> : <span>Email address to come</span>}
          </li>
          <li className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
            {site.phone ? <a href={`tel:${site.phone}`} className="hover:text-forest-foreground">{site.phone}</a> : <span>Phone number to come</span>}
          </li>
          <li className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-lime" aria-hidden="true" />
            <span>{site.address || "Registered address to come"}</span>
          </li>
        </ul>
      </div>
      {columns.map((col) => (
        <nav key={col.title} aria-label={col.title}>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-lime">{col.title}</h2>
          <ul className="mt-4 space-y-2.5">
            {col.links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-forest-muted transition-colors hover:text-forest-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>
    <div className="border-t border-forest-foreground/10">
      <div className="container flex flex-col gap-3 py-6 text-xs text-forest-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. {site.registration || "Registration details to be added."}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li><Link to="/privacy" className="hover:text-forest-foreground">Privacy</Link></li>
          <li><Link to="/terms" className="hover:text-forest-foreground">Terms</Link></li>
          <li><Link to="/refund" className="hover:text-forest-foreground">Refunds</Link></li>
          <li><Link to="/admin" className="hover:text-forest-foreground">Admin sign-in</Link></li>
        </ul>
      </div>
    </div>
  </footer>
);
