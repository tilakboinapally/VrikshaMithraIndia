import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, LogOut, ShieldAlert } from "lucide-react";
import { Seo } from "@/components/layout/Seo";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAdmin } from "@/hooks/use-admin";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { AdminSignIn } from "@/pages/admin/AdminSignIn";
import { BoardManager } from "@/pages/admin/BoardManager";
import { MinutesManager } from "@/pages/admin/MinutesManager";

const Shell = ({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) => (
  <div className="min-h-screen bg-secondary">
    <header className="border-b bg-background">
      <div className="container flex h-16 items-center justify-between">
        <Logo />
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to website
        </Link>
      </div>
    </header>
    <main className={wide ? "container py-10" : "container flex justify-center py-16"}>
      {wide ? children : <div className="w-full max-w-md rounded-2xl bg-background p-8 shadow-card">{children}</div>}
    </main>
  </div>
);

const Admin = () => {
  const { loading, session, isAdmin } = useAdmin();

  // Keep the admin area out of search engines.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  if (!isSupabaseConfigured) {
    return (
      <Shell>
        <Seo title="Admin" />
        <h1 className="text-2xl font-semibold">Admin area not connected yet</h1>
        <p className="mt-3 text-muted-foreground">
          The admin area needs the website database. Once it is set up (see "Admin area setup" in the README), board members and meeting minutes are managed here.
        </p>
      </Shell>
    );
  }

  if (loading) {
    return (
      <Shell>
        <Seo title="Admin" />
        <div className="space-y-3" aria-busy="true" aria-label="Checking your sign-in">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-10 w-full" />
        </div>
      </Shell>
    );
  }

  if (!session) {
    return (
      <Shell>
        <Seo title="Admin sign-in" />
        <AdminSignIn />
      </Shell>
    );
  }

  const signOut = () => supabase?.auth.signOut();

  if (!isAdmin) {
    return (
      <Shell>
        <Seo title="Admin" />
        <ShieldAlert className="h-10 w-10 text-destructive" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-semibold">This account is not an admin</h1>
        <p className="mt-2 text-muted-foreground">You are signed in as {session.user.email}. Ask an existing admin to give this account access.</p>
        <Button variant="outline" className="mt-6" onClick={signOut}>
          <LogOut aria-hidden="true" /> Sign out
        </Button>
      </Shell>
    );
  }

  return (
    <Shell wide>
      <Seo title="Admin" />
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Admin</p>
          <h1 className="text-3xl font-semibold md:text-4xl">Manage the website</h1>
          <p className="mt-1 text-sm text-muted-foreground">Signed in as {session.user.email}</p>
        </div>
        <Button variant="outline" onClick={signOut}>
          <LogOut aria-hidden="true" /> Sign out
        </Button>
      </div>
      <Tabs defaultValue="board">
        <TabsList className="mb-6 rounded-full bg-background p-1">
          <TabsTrigger value="board" className="rounded-full px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Board members</TabsTrigger>
          <TabsTrigger value="minutes" className="rounded-full px-5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Meeting minutes</TabsTrigger>
        </TabsList>
        <div className="rounded-2xl bg-background p-5 shadow-card md:p-8">
          <TabsContent value="board" className="mt-0"><BoardManager /></TabsContent>
          <TabsContent value="minutes" className="mt-0"><MinutesManager /></TabsContent>
        </div>
      </Tabs>
    </Shell>
  );
};

export default Admin;
