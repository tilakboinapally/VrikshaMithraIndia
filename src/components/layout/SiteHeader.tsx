import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/site/Logo";
import { navGroups, navLinks } from "@/content/site";
import { cn } from "@/lib/utils";

const linkBase =
  "rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const groupActive = (paths: string[]) => paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,box-shadow] duration-200",
        scrolled ? "border-border bg-background/90 shadow-sm backdrop-blur-md" : "border-transparent bg-background",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navGroups.map((group) => (
            <DropdownMenu key={group.label}>
              <DropdownMenuTrigger
                className={cn(linkBase, "inline-flex items-center gap-1", groupActive(group.items.map((i) => i.to)) && "bg-secondary text-foreground")}
              >
                {group.label}
                <ChevronDown className="h-4 w-4 opacity-60" aria-hidden="true" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72 rounded-xl p-2">
                {group.items.map((item) => (
                  <DropdownMenuItem key={item.to} asChild className="cursor-pointer rounded-lg p-3">
                    <Link to={item.to} className="flex flex-col items-start gap-0.5">
                      <span className="text-sm font-semibold text-foreground">{item.label}</span>
                      {item.description && <span className="text-xs text-muted-foreground">{item.description}</span>}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ))}
          {navLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => cn(linkBase, isActive && "bg-secondary text-foreground")}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/get-involved#volunteer">Volunteer with us</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm overflow-y-auto">
              <SheetHeader className="text-left">
                <SheetTitle className="font-display text-2xl">Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-6 flex flex-col gap-6">
                <Link to="/" className="text-lg font-semibold">
                  Home
                </Link>
                {navGroups.map((group) => (
                  <div key={group.label}>
                    <p className="eyebrow mb-2">{group.label}</p>
                    <ul className="flex flex-col">
                      {group.items.map((item) => (
                        <li key={item.to}>
                          <Link to={item.to} className="block rounded-lg py-2.5 text-base font-medium hover:text-primary">
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <ul className="flex flex-col border-t pt-4">
                  {navLinks.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="block rounded-lg py-2.5 text-base font-medium hover:text-primary">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Button asChild size="lg">
                  <Link to="/get-involved#volunteer">Volunteer with us</Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
