"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";

export function SubmitButton({ children, enCours = "Enregistrement…", className }: { children: React.ReactNode; enCours?: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className={className}>
      {pending ? enCours : children}
    </Button>
  );
}
