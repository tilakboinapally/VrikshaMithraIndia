import { requireSupabase } from "@/lib/supabase";

export type MeetingMinutes = {
  id: string;
  title: string;
  meeting_date: string; // YYYY-MM-DD
  attendees: string;
  notes: string;
  file_path: string | null;
  file_name: string | null;
  created_at?: string;
  updated_at?: string;
};

export type MeetingMinutesInput = Omit<MeetingMinutes, "id" | "created_at" | "updated_at">;

// Private bucket: only admins can read or write (see supabase/migrations).
const MINUTES_BUCKET = "meeting-minutes";
const MAX_FILE_BYTES = 20 * 1024 * 1024;

export async function listMinutes(): Promise<MeetingMinutes[]> {
  const db = requireSupabase();
  const { data, error } = await db
    .from("meeting_minutes")
    .select("*")
    .order("meeting_date", { ascending: false });
  if (error) throw error;
  return data as MeetingMinutes[];
}

export async function saveMinutes(input: MeetingMinutesInput, id?: string): Promise<MeetingMinutes> {
  const db = requireSupabase();
  const query = id
    ? db.from("meeting_minutes").update(input).eq("id", id).select().single()
    : db.from("meeting_minutes").insert(input).select().single();
  const { data, error } = await query;
  if (error) throw error;
  return data as MeetingMinutes;
}

export async function deleteMinutes(item: MeetingMinutes): Promise<void> {
  const db = requireSupabase();
  const { error } = await db.from("meeting_minutes").delete().eq("id", item.id);
  if (error) throw error;
  if (item.file_path) await db.storage.from(MINUTES_BUCKET).remove([item.file_path]);
}

export async function uploadMinutesFile(file: File): Promise<{ path: string; name: string }> {
  if (file.size > MAX_FILE_BYTES) throw new Error("Please choose a file under 20 MB.");
  const db = requireSupabase();
  const ext = (file.name.split(".").pop() || "pdf").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await db.storage.from(MINUTES_BUCKET).upload(path, file, {
    contentType: file.type || undefined,
  });
  if (error) throw error;
  return { path, name: file.name };
}

export async function removeMinutesFile(path: string): Promise<void> {
  const db = requireSupabase();
  await db.storage.from(MINUTES_BUCKET).remove([path]);
}

/** Short-lived link so the file is never public. */
export async function minutesFileUrl(path: string): Promise<string> {
  const db = requireSupabase();
  const { data, error } = await db.storage.from(MINUTES_BUCKET).createSignedUrl(path, 60);
  if (error) throw error;
  return data.signedUrl;
}
