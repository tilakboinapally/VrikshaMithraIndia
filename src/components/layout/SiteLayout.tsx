import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

/** Scrolls to the top on page change, or to #section when the link has one. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export const SiteLayout = () => (
  <div className="flex min-h-screen flex-col">
    <ScrollManager />
    <SiteHeader />
    <main id="main" className="flex-1">
      <Outlet />
    </main>
    <SiteFooter />
  </div>
);
