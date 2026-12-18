import { useState } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requireSupabase } from "@/lib/supabase";

/**
 * Passwordless sign-in: Supabase emails a one-time link. New accounts are
 * never created from here (shouldCreateUser: false), so only people an
 * owner has invited in the Supabase dashboard can sign in.
 */
export const AdminSignIn = () => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    const { error } = await requireSupabase().auth.signInWithOtp({
      email: email.trim(),
      options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}${import.meta.env.BASE_URL}admin` },
    });
    // Same message whether or not the account exists, so the form does not reveal who is an admin.
    setState(error && error.status !== 422 && error.status !== 400 ? "error" : "sent");
  };

  if (state === "sent") {
    return (
      <div role="status" className="text-center">
        <MailCheck className="mx-auto h-12 w-12 text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-semibold">Check your email</h2>
        <p className="mt-2 text-muted-foreground">If {email} belongs to an admin, a sign-in link is on its way. It works once.</p>
        <Button variant="outline" className="mt-6" onClick={() => setState("idle")}>Use another email</Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <h2 className="text-2xl font-semibold">Admin sign-in</h2>
        <p className="mt-1 text-muted-foreground">We will email you a one-time sign-in link.</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="admin-email">Email</Label>
        <Input id="admin-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      {state === "error" && <p role="alert" className="text-sm text-destructive">Something went wrong. Please try again in a minute.</p>}
      <Button type="submit" className="w-full" disabled={state === "sending" || !email}>
        {state === "sending" && <Loader2 className="animate-spin" aria-hidden="true" />}
        Email me a sign-in link
      </Button>
    </form>
  );
};
