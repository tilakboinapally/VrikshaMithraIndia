import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormSuccess } from "@/components/forms/FormResult";
import { submitVolunteer, type VolunteerSignup } from "@/lib/forms";

const interestOptions = ["Planting days", "Caring for planted sites", "School and college sessions", "Photos and social media", "Organising events"];
const availabilityOptions = ["Weekends", "Weekday mornings", "Weekday evenings", "A few times a year"];

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().min(6, "Please enter a phone number").max(40),
  city: z.string().trim().min(1, "Please tell us your town or city").max(120),
  interests: z.array(z.string()).min(1, "Please choose at least one"),
  availability: z.string().min(1, "Please choose when you are free"),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree so we can contact you" }) }),
});

type Values = z.infer<typeof schema>;

export const VolunteerForm = () => {
  const [done, setDone] = useState<null | { stored: boolean }>(null);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", city: "", interests: [], availability: "", message: "", consent: false as unknown as true },
  });

  const onSubmit = async (values: Values) => {
    setError(null);
    try {
      const result = await submitVolunteer({ ...values, message: values.message || undefined } as VolunteerSignup);
      setDone(result);
      form.reset();
    } catch {
      setError("Sorry, your sign-up could not be sent. Please try again in a moment.");
    }
  };

  if (done) {
    return <FormSuccess title="Welcome aboard" text="Thank you for signing up. We will be in touch about the next planting day." stored={done.stored} onReset={() => setDone(null)} />;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2" noValidate>
        <FormField control={form.control} name="name" render={({ field }) => (
          <FormItem>
            <FormLabel>Your name</FormLabel>
            <FormControl><Input autoComplete="name" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="email" render={({ field }) => (
          <FormItem>
            <FormLabel>Email</FormLabel>
            <FormControl><Input type="email" autoComplete="email" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="phone" render={({ field }) => (
          <FormItem>
            <FormLabel>Phone</FormLabel>
            <FormControl><Input type="tel" autoComplete="tel" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="city" render={({ field }) => (
          <FormItem>
            <FormLabel>Town or city</FormLabel>
            <FormControl><Input autoComplete="address-level2" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="interests" render={({ field }) => (
          <FormItem className="sm:col-span-2">
            <FormLabel>How would you like to help?</FormLabel>
            <FormDescription>Choose as many as you like.</FormDescription>
            <div className="grid gap-2 sm:grid-cols-2">
              {interestOptions.map((opt) => {
                const checked = field.value.includes(opt);
                return (
                  <label key={opt} className="flex cursor-pointer items-center gap-3 rounded-xl border bg-background p-3 transition-colors has-[:checked]:border-primary has-[:checked]:bg-secondary">
                    <Checkbox
                      checked={checked}
                      onCheckedChange={(v) => field.onChange(v === true ? [...field.value, opt] : field.value.filter((x) => x !== opt))}
                    />
                    <span className="text-sm font-medium">{opt}</span>
                  </label>
                );
              })}
            </div>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="availability" render={({ field }) => (
          <FormItem>
            <FormLabel>When are you usually free?</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger><SelectValue placeholder="Choose one" /></SelectTrigger>
              </FormControl>
              <SelectContent>
                {availabilityOptions.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem className="sm:col-span-2">
            <FormLabel>Anything else? (optional)</FormLabel>
            <FormControl><Textarea rows={4} {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="consent" render={({ field }) => (
          <FormItem className="sm:col-span-2">
            <div className="flex items-start gap-3">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} className="mt-0.5" />
              </FormControl>
              <FormLabel className="font-normal leading-snug text-muted-foreground">
                I agree that my details are used only to organise volunteering, as described in the{" "}
                <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4">privacy policy</Link>. I can ask for them to be deleted at any time.
              </FormLabel>
            </div>
            <FormMessage />
          </FormItem>
        )} />
        {error && <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">{error}</p>}
        <div className="sm:col-span-2">
          <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
            Sign me up
          </Button>
        </div>
      </form>
    </Form>
  );
};
