import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhotoPlaceholder } from "@/components/site/Placeholder";
import { site } from "@/content/site";

export const Hero = () => (
  <section className="relative overflow-hidden bg-secondary">
    <div className="leaf-pattern absolute inset-0 opacity-70" aria-hidden="true" />
    <div className="container relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="eyebrow mb-5 rounded-full bg-background px-3 py-1.5 shadow-sm">
          <Sprout className="h-4 w-4" aria-hidden="true" />
          {site.tagline}
        </p>
        <h1 className="text-[2.6rem] font-semibold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
          Growing a <span className="relative whitespace-nowrap text-primary">
            greener
            <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full text-lime" aria-hidden="true" preserveAspectRatio="none">
              <path d="M2 9c50-7 140-8 196-3" stroke="currentColor" strokeWidth="6" fill="none" strokeLinecap="round" />
            </svg>
          </span>{" "}
          future, one tree at a time
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">{site.shortMission}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/get-involved#volunteer">
              Volunteer with us <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/about">Read our story</Link>
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative"
      >
        <div className="grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4" style={{ aspectRatio: "5 / 5" }}>
          <PhotoPlaceholder label="Planting day photo" tone="dark" className="col-span-3 row-span-6 rounded-2xl shadow-pop" />
          <PhotoPlaceholder label="Sapling photo" className="col-span-2 row-span-3 rounded-2xl shadow-card" />
          <PhotoPlaceholder label="Volunteers photo" className="col-span-2 row-span-3 rounded-2xl shadow-card" />
        </div>
      </motion.div>
    </div>
  </section>
);
