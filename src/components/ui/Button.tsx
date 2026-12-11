import Link from "next/link";
import { cn } from "@/lib/cn";

// LE bouton du site (repris de Zenab Glass / Dabali 35) : lien si `href`, sinon <button>.
const base =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:cursor-wait disabled:opacity-60";

const variantes = {
  /** Bouton principal : framboise (clair) / rose vif (sombre) */
  plein: "bg-accent text-sur-accent hover:bg-accent-survol",
  /** Bouton secondaire : contour */
  contour: "border border-encre/25 text-encre hover:border-accent hover:text-accent",
  /** Contour clair, posé sur une photo (hero) */
  clair: "border border-white/60 text-[#fffbfa] backdrop-blur-sm hover:bg-white/15",
  /** Discret, sur fond rose */
  doux: "bg-fond-carte text-encre hover:text-accent ombre-douce",
} as const;

const tailles = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
} as const;

type Props = {
  href?: string;
  variante?: keyof typeof variantes;
  taille?: keyof typeof tailles;
  nouvelOnglet?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button({ href, variante = "plein", taille = "md", nouvelOnglet, className, children, ...rest }: Props) {
  const classes = cn(base, variantes[variante], tailles[taille], className);
  if (href) {
    const externe = nouvelOnglet ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return href.startsWith("/") && !href.startsWith("/#") ? (
      <Link href={href} className={classes} {...externe}>{children}</Link>
    ) : (
      <a href={href} className={classes} {...externe}>{children}</a>
    );
  }
  return <button className={classes} {...rest}>{children}</button>;
}
