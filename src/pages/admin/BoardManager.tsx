import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { EyeOff, Loader2, Pencil, Plus, Trash2, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  boardPhotoUrl,
  deleteBoardMember,
  listBoardMembers,
  removeBoardPhoto,
  saveBoardMember,
  uploadBoardPhoto,
  type BoardMember,
  type BoardMemberInput,
} from "@/lib/board";

const empty: BoardMemberInput = { name: "", role: "", bio: "", photo_path: null, sort_order: 0, published: false };

const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");

const MemberDialog = ({ member, open, onClose, nextOrder }: { member: BoardMember | null; open: boolean; onClose: () => void; nextOrder: number }) => {
  const qc = useQueryClient();
  const [values, setValues] = useState<BoardMemberInput>(member ? { ...member } : { ...empty, sort_order: nextOrder });
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const preview = file ? URL.createObjectURL(file) : boardPhotoUrl(values.photo_path);

  const set = <K extends keyof BoardMemberInput>(k: K, v: BoardMemberInput[K]) => setValues((s) => ({ ...s, [k]: v }));

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!values.name.trim()) return;
    setSaving(true);
    try {
      let photo_path = values.photo_path;
      if (file) photo_path = await uploadBoardPhoto(file);
      await saveBoardMember({ ...values, name: values.name.trim(), role: values.role.trim(), bio: values.bio.trim(), photo_path }, member?.id);
      // Remove the old photo only after the profile points at the new one.
      if (file && member?.photo_path && member.photo_path !== photo_path) await removeBoardPhoto(member.photo_path);
      await qc.invalidateQueries({ queryKey: ["board-members"] });
      toast.success(member ? "Profile updated" : "Board member added");
      onClose();
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{member ? "Edit board member" : "Add a board member"}</DialogTitle>
          <DialogDescription>Only published profiles are shown on the public Board page.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSave} className="space-y-4" id="member-form">
          <div className="flex items-center gap-4">
            <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary">
              {preview ? <img src={preview} alt="" className="h-full w-full object-cover" /> : <UserRound className="m-auto mt-6 h-10 w-10 text-primary/50" aria-hidden="true" />}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="photo">Photo</Label>
              <Input id="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
              <p className="text-xs text-muted-foreground">JPG, PNG or WebP, under 5 MB. Use photos the person has agreed to share.</p>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" required maxLength={120} value={values.name} onChange={(e) => set("name", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="role">Role</Label>
            <Input id="role" maxLength={120} placeholder="For example: Chairperson, Treasurer" value={values.role} onChange={(e) => set("role", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="bio">Short bio</Label>
            <Textarea id="bio" rows={5} maxLength={2000} value={values.bio} onChange={(e) => set("bio", e.target.value)} />
            <p className="text-xs text-muted-foreground">{values.bio.length} / 2000</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="order">Order on page</Label>
              <Input id="order" type="number" min={0} value={values.sort_order} onChange={(e) => set("sort_order", Number(e.target.value) || 0)} />
            </div>
            <div className="flex items-end gap-3 pb-2">
              <Switch id="published" checked={values.published} onCheckedChange={(v) => set("published", v)} />
              <Label htmlFor="published">Show on website</Label>
            </div>
          </div>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} type="button">Cancel</Button>
          <Button type="submit" form="member-form" disabled={saving || !values.name.trim()}>
            {saving && <Loader2 className="animate-spin" aria-hidden="true" />}
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const BoardManager = () => {
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ["board-members"], queryFn: listBoardMembers });
  const [editing, setEditing] = useState<BoardMember | null | "new">(null);
  const [toDelete, setToDelete] = useState<BoardMember | null>(null);

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await deleteBoardMember(toDelete);
      await qc.invalidateQueries({ queryKey: ["board-members"] });
      toast.success("Board member removed");
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setToDelete(null);
    }
  };

  const members = data ?? [];
  const nextOrder = members.length ? Math.max(...members.map((m) => m.sort_order)) + 1 : 0;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold">Board members</h2>
          <p className="text-sm text-muted-foreground">Names, photos and bios for the public Board page.</p>
        </div>
        <Button onClick={() => setEditing("new")}>
          <Plus aria-hidden="true" /> Add board member
        </Button>
      </div>

      {isLoading && <div className="space-y-3">{[1, 2, 3].map((n) => <Skeleton key={n} className="h-20 rounded-xl" />)}</div>}
      {isError && <p role="alert" className="text-destructive">Could not load board members.</p>}
      {!isLoading && members.length === 0 && (
        <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">No board members yet. Add the first one.</p>
      )}

      <ul className="space-y-3">
        {members.map((m) => {
          const photo = boardPhotoUrl(m.photo_path);
          return (
            <li key={m.id} className="flex items-center gap-4 rounded-xl border bg-card p-3 pr-4">
              <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-secondary">
                {photo ? <img src={photo} alt="" className="h-full w-full object-cover" /> : <UserRound className="m-auto mt-4 h-7 w-7 text-primary/50" aria-hidden="true" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{m.name}</p>
                <p className="truncate text-sm text-muted-foreground">{m.role || "No role set"}</p>
              </div>
              {!m.published && (
                <span className="hidden items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> Hidden
                </span>
              )}
              <Button variant="ghost" size="icon" aria-label={`Edit ${m.name}`} onClick={() => setEditing(m)}>
                <Pencil />
              </Button>
              <Button variant="ghost" size="icon" aria-label={`Remove ${m.name}`} onClick={() => setToDelete(m)}>
                <Trash2 className="text-destructive" />
              </Button>
            </li>
          );
        })}
      </ul>

      {editing && (
        <MemberDialog
          key={editing === "new" ? "new" : editing.id}
          member={editing === "new" ? null : editing}
          open
          nextOrder={nextOrder}
          onClose={() => setEditing(null)}
        />
      )}

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove {toDelete?.name}?</AlertDialogTitle>
            <AlertDialogDescription>This deletes the profile and its photo. It cannot be undone. To hide it for now, edit it and turn off "Show on website" instead.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Remove</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
