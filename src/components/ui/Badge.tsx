import { cn } from "@/lib/cn";

const tons = {
  doux: "bg-fond-rose text-encre",
  accent: "bg-accent text-sur-accent",
} as const;

export function Badge({ ton = "doux", className, children }: { ton?: keyof typeof tons; className?: string; children: React.ReactNode }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold", tons[ton], className)}>{children}</span>;
}
