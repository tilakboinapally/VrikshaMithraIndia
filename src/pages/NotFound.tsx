import { Link } from "react-router-dom";
import { Seo } from "@/components/layout/Seo";
import { Button } from "@/components/ui/button";
import { LeafMark } from "@/components/site/Logo";

const NotFound = () => (
  <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
    <Seo title="Page not found" />
    <LeafMark className="h-16 w-16 text-primary" />
    <h1 className="mt-6 text-4xl font-semibold">This page has not grown yet</h1>
    <p className="mt-3 max-w-md text-muted-foreground">The link may be old, or the page may have moved.</p>
    <Button asChild className="mt-8">
      <Link to="/">Back to home</Link>
    </Button>
  </section>
);

export default NotFound;
