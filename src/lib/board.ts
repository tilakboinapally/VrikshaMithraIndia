import { requireSupabase, supabase } from "@/lib/supabase";

export type BoardMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo_path: string | null;
  sort_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
};

export type BoardMemberInput = Omit<BoardMember, "id" | "created_at" | "updated_at">;

const PHOTO_BUCKET = "board-photos";

export function boardPhotoUrl(path: string | null): string | null {
  if (!path || !supabase) return null;
  return supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Public list: row-level rules only return published members to visitors. */
export async function listBoardMembers(): Promise<BoardMember[]> {
  const db = requireSupabase();
  const { data, error } = await db
    .from("board_members")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });
  if (error) throw error;
  return data as BoardMember[];
}

export async function saveBoardMember(input: BoardMemberInput, id?: string): Promise<BoardMember> {
  const db = requireSupabase();
  const query = id
    ? db.from("board_members").update(input).eq("id", id).select().single()
    : db.from("board_members").insert(input).select().single();
  const { data, error } = await query;
  if (error) throw error;
  return data as BoardMember;
}

export async function deleteBoardMember(member: BoardMember): Promise<void> {
  const db = requireSupabase();
  const { error } = await db.from("board_members").delete().eq("id", member.id);
  if (error) throw error;
  if (member.photo_path) {
    await db.storage.from(PHOTO_BUCKET).remove([member.photo_path]);
  }
}

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export async function uploadBoardPhoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.");
  if (file.size > MAX_PHOTO_BYTES) throw new Error("Please choose a photo under 5 MB.");
  const db = requireSupabase();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await db.storage.from(PHOTO_BUCKET).upload(path, file, {
    cacheControl: "3600",
    contentType: file.type,
  });
  if (error) throw error;
  return path;
}

export async function removeBoardPhoto(path: string): Promise<void> {
  const db = requireSupabase();
  await db.storage.from(PHOTO_BUCKET).remove([path]);
}
