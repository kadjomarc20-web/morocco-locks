import Link from "next/link";
import { deconnexion } from "@/app/admin/actions/auth";
import { salon } from "@/content/salon";

const liens = [
  { href: "/admin", label: "Coiffures" },
  { href: "/admin/produits", label: "Produits" },
  { href: "/admin/infos", label: "Infos & annonce" },
];

export function NavAdmin() {
  return (
    <header className="border-b border-ligne bg-fond-carte">
      <nav aria-label="Administration" className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-2 text-sm font-semibold">
        <span className="font-titre text-lg">Admin {salon.nom}</span>
        {liens.map((l) => <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-accent">{l.label}</Link>)}
        <Link href="/" target="_blank" className="inline-flex min-h-11 items-center hover:text-accent">Voir le site ↗</Link>
        <form action={deconnexion} className="ml-auto">
          <button type="submit" className="min-h-11 cursor-pointer underline hover:text-accent">Déconnexion</button>
        </form>
      </nav>
    </header>
  );
}
