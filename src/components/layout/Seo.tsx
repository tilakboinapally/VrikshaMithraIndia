import { useEffect } from "react";
import { site } from "@/content/site";

/** Sets the browser tab title and description for each page. */
export const Seo = ({ title, description }: { title?: string; description?: string }) => {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name}: ${site.tagline}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description || site.shortMission);
  }, [title, description]);
  return null;
};
