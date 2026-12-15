import { supabase } from "@/lib/supabase";

export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  consent: boolean;
};

export type VolunteerSignup = {
  name: string;
  email: string;
  phone: string;
  city: string;
  interests: string[];
  availability: string;
  message?: string;
  consent: boolean;
};

export type SubmitResult = { stored: boolean };

/**
 * Saves a form submission. Visitors can only insert rows; nobody but an
 * admin can read them (see supabase/migrations). When the database is not
 * connected yet, the submission is not stored and the caller tells the user.
 */
async function insert(table: string, row: Record<string, unknown>): Promise<SubmitResult> {
  if (!supabase) return { stored: false };
  const { error } = await supabase.from(table).insert({ ...row, consent_at: new Date().toISOString() });
  if (error) throw error;
  return { stored: true };
}

export const submitContact = (data: ContactMessage) => insert("contact_messages", data);
export const submitVolunteer = (data: VolunteerSignup) => insert("volunteer_signups", data);
