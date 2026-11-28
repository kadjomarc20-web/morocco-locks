import { cn } from "@/lib/cn";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex items-center rounded-full bg-fond-rose px-2.5 py-1 text-xs font-semibold text-encre", className)}>{children}</span>;
}
