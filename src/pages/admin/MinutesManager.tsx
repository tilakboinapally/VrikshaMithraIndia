import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format, parseISO } from "date-fns";
import { FileText, Loader2, Lock, Paperclip, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import {
  deleteMinutes,
  listMinutes,
  minutesFileUrl,
  removeMinutesFile,
  saveMinutes,
  uploadMinutesFile,
  type MeetingMinutes,
  type MeetingMinutesInput,
} from "@/lib/minutes";

const today = () => new Date().toISOString().slice(0, 10);
const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");
const prettyDate = (d: string) => format(parseISO(d), "d MMMM yyyy");

const MinutesDialog = ({ item, onClose }: { item: MeetingMinutes | null; onClose: () => void }) => {
  const qc = useQueryClient();
  const [values, setValues] = useState<MeetingMinutesInput>(
    item ? { ...item } : { title: "Board meeting", meeting_date: today(), attendees: "", notes: "", file_path: null, file_name: null },
  );
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof MeetingMinutesInput>(k: K, v: MeetingMinutesInput[K]) => setValues((s) => ({ ...s, [k]: v }));

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      let { file_path, file_name } = values;
      if (file) {
        const up = await uploadMinutesFile(file);
        file_path = up.path;
        file_name = up.name;
      }
      await saveMinutes({ ...values, title: values.title.trim(), file_path, file_name }, item?.id);
      // Remove a replaced attachment only after the record points at the new file.
      if (file && item?.file_path && item.file_path !== file_path) await removeMinutesFile(item.file_path);
      await qc.invalidateQueries({ queryKey: ["meeting-minutes"] });
      toast.success(item ? "Minutes updated" : "Minutes saved");
      onClose();
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{item ? "Edit minutes" : "Add meeting minutes"}</DialogTitle>
          <DialogDescription>Minutes are private. Only admins can see them.</DialogDescription>
        </DialogHeader>
        <form id="minutes-form" onSubmit={onSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
            <div className="space-y-1.5">
              <Label htmlFor="m-title">Meeting</Label>
              <Input id="m-title" required maxLength={200} value={values.title} onChange={(e) => set("title", e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="m-date">Date</Label>
              <Input id="m-date" type="date" required value={values.meeting_date} onChange={(e) => set("meeting_date", e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="m-attendees">Present</Label>
            <Input id="m-attendees" placeholder="Names of people present" value={values.attendees} onChange={(e) => set("attendees", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="m-notes">Minutes</Label>
            <Textarea id="m-notes" rows={10} placeholder="Agenda, discussion, decisions and actions" value={values.notes} onChange={(e) => set("notes", e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="m-file">Attach the signed copy (optional)</Label>
            <Input id="m-file" type="file" accept=".pdf,.doc,.docx,image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            {values.file_name && !file && <p className="text-xs text-muted-foreground">Current file: {values.file_name}. Choosing a new file replaces it.</p>}
          </div>
        </form>
        <DialogFooter>
          <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" form="minutes-form" disabled={saving || !values.title.trim() || !values.meeting_date}>
            {saving && <Loader2 className="animate-spin" aria-hidden="true" />}
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const MinutesManager = () => {
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery({ queryKey: ["meeting-minutes"], queryFn: listMinutes });
  const [editing, setEditing] = useState<MeetingMinutes | null | "new">(null);
  const [toDelete, setToDelete] = useState<MeetingMinutes | null>(null);

  const openFile = async (path: string) => {
    try {
      window.open(await minutesFileUrl(path), "_blank", "noopener");
    } catch (err) {
      toast.error(errorText(err));
    }
  };

  const confirmDelete = async () => {
    if (!toDelete) return;
    try {
      await deleteMinutes(toDelete);
      await qc.invalidateQueries({ queryKey: ["meeting-minutes"] });
      toast.success("Minutes deleted");
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setToDelete(null);
    }
  };

  const items = data ?? [];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-2xl font-semibold">
            Meeting minutes <Lock className="h-4 w-4 text-muted-foreground" aria-label="Admins only" />
          </h2>
          <p className="text-sm text-muted-foreground">Visible to admins only.</p>
        </div>
        <Button onClick={() => setEditing("new")}>
          <Plus aria-hidden="true" /> Add minutes
        </Button>
      </div>

      {isLoading && <div className="space-y-3">{[1, 2].map((n) => <Skeleton key={n} className="h-16 rounded-xl" />)}</div>}
      {isError && <p role="alert" className="text-destructive">Could not load minutes.</p>}
      {!isLoading && items.length === 0 && (
        <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">No minutes yet. Add the first meeting.</p>
      )}

      <Accordion type="multiple" className="space-y-3">
        {items.map((m) => (
          <AccordionItem key={m.id} value={m.id} className="rounded-xl border bg-card px-4">
            <AccordionTrigger className="hover:no-underline">
              <span className="flex items-center gap-3 text-left">
                <FileText className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <span className="block font-semibold">{m.title}</span>
                  <span className="block text-sm font-normal text-muted-foreground">{prettyDate(m.meeting_date)}</span>
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              {m.attendees && <p className="mb-3 text-sm"><strong>Present:</strong> {m.attendees}</p>}
              <div className="whitespace-pre-wrap rounded-lg bg-secondary p-4 text-sm leading-relaxed">{m.notes || "No notes written."}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {m.file_path && (
                  <Button variant="outline" size="sm" onClick={() => openFile(m.file_path!)}>
                    <Paperclip aria-hidden="true" /> {m.file_name || "Open file"}
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => setEditing(m)}>
                  <Pencil aria-hidden="true" /> Edit
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive" onClick={() => setToDelete(m)}>
                  <Trash2 aria-hidden="true" /> Delete
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {editing && <MinutesDialog key={editing === "new" ? "new" : editing.id} item={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}

      <AlertDialog open={!!toDelete} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete these minutes?</AlertDialogTitle>
            <AlertDialogDescription>
              {toDelete && `${toDelete.title}, ${prettyDate(toDelete.meeting_date)}.`} The record and any attached file are deleted for good.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
