import { cn } from "@/lib/cn";

/** Largeur maximale + marges latérales : le même cadre pour toutes les sections. */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 md:px-8", className)}>{children}</div>;
}
