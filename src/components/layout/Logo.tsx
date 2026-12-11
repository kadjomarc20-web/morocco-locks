import Link from "next/link";
import { salon } from "@/content/salon";

/** Logo provisoire (texte + petite tresse dessinée). [À compléter] par le vrai logo : public/images/logo.svg */
export function Logo() {
  return (
    <Link href="/" aria-label={`${salon.nom} — accueil`} className="inline-flex min-h-11 items-center gap-2 text-encre">
      <svg viewBox="0 0 24 32" aria-hidden className="h-7 w-5 shrink-0 text-accent sm:h-8 sm:w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M8 2c8 4 8 8 0 12s-8 8 0 12" />
        <path d="M16 2c-8 4-8 8 0 12s8 8 0 12" />
        <circle cx="12" cy="30" r="1.6" fill="currentColor" stroke="none" />
      </svg>
      <span className="font-titre text-lg font-medium tracking-tight whitespace-nowrap sm:text-xl">
        Morocco <span className="italic text-accent">Locks</span>
      </span>
    </Link>
  );
}
