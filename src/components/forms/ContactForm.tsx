import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormSuccess } from "@/components/forms/FormResult";
import { submitContact, type ContactMessage } from "@/lib/forms";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().min(1, "Please choose a topic"),
  message: z.string().trim().min(10, "Please write a little more (at least 10 characters)").max(4000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please agree so we can reply to you" }) }),
});

type Values = z.infer<typeof schema>;

const topics = ["General question", "Volunteering", "Partnering or a planting day", "Supporting our work", "Media", "Something else"];

export const ContactForm = () => {
  const [done, setDone] = useState<null | { stored: boolean }>(null);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "", consent: false as unknown as true },
  });

  const onSubmit = async (values: Values) => {
    setError(null);
    try {
      const result = await submitContact({ ...values, phone: values.phone || undefined } as ContactMessage);
      setDone(result);
      form.reset();
    } catch {
      setError("Sorry, your message could not be sent. Please try again in a moment.");
    }
  };

  if (done) {
    return <FormSuccess title="Thank you for writing" text="We read every message and will reply by email." stored={done.stored} onReset={() => setDone(null)} />;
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
            <FormLabel>Phone (optional)</FormLabel>
            <FormControl><Input type="tel" autoComplete="tel" {...field} /></FormControl>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="subject" render={({ field }) => (
          <FormItem>
            <FormLabel>Topic</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger><SelectValue placeholder="Choose a topic" /></SelectTrigger>
              </FormControl>
              <SelectContent>
                {topics.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )} />
        <FormField control={form.control} name="message" render={({ field }) => (
          <FormItem className="sm:col-span-2">
            <FormLabel>Message</FormLabel>
            <FormControl><Textarea rows={6} {...field} /></FormControl>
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
                I agree that my details are used only to reply to this message, as described in the{" "}
                <Link to="/privacy" className="font-semibold text-primary underline underline-offset-4">privacy policy</Link>.
              </FormLabel>
            </div>
            <FormMessage />
          </FormItem>
        )} />
        {error && <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">{error}</p>}
        <div className="sm:col-span-2">
          <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting && <Loader2 className="animate-spin" aria-hidden="true" />}
            Send message
          </Button>
        </div>
      </form>
    </Form>
  );
};
