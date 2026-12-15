import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const FormSuccess = ({ title, text, stored, onReset }: { title: string; text: string; stored: boolean; onReset: () => void }) => (
  <div role="status" className="rounded-2xl bg-secondary p-8 text-center">
    <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden="true" />
    <h3 className="mt-4 text-2xl font-semibold">{title}</h3>
    <p className="mt-2 text-muted-foreground">{text}</p>
    {!stored && (
      <p className="mx-auto mt-4 max-w-md rounded-lg border border-dashed border-primary/50 bg-background p-3 text-sm text-foreground">
        Preview only: this form is not connected to the database yet, so your details were not saved.
      </p>
    )}
    <Button variant="outline" className="mt-6" onClick={onReset}>
      Send another
    </Button>
  </div>
);
