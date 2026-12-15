import { Seo } from "@/components/layout/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { DraftBadge, PhotoPlaceholder } from "@/components/site/Placeholder";

// Replace these with real photos (taken with consent) as { src, alt, caption }.
const slots = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  span: i === 0 || i === 5 ? "sm:col-span-2 sm:row-span-2" : "",
}));

const Gallery = () => (
  <>
    <Seo title="Photo gallery" description="Photos from our planting days, workshops and sites." />
    <PageHeader eyebrow="From the field" title="Photo gallery" intro="Planting days, workshops and the trees we look after." />
    <section className="py-16 md:py-24">
      <div className="container">
        <p className="mb-8">
          <DraftBadge>Real photos to be added, with consent from everyone shown</DraftBadge>
        </p>
        <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {slots.map((s) => (
            <li key={s.id} className={s.span}>
              <PhotoPlaceholder className="h-full w-full rounded-2xl" tone={s.id % 4 === 0 ? "dark" : "light"} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);

export default Gallery;
