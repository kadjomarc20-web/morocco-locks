import type { Metadata } from "next";
import { CREDITS_PHOTOS } from "@/content/credits-photos";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Crédits photos", robots: { index: false } };

/** Les photographes des photos de démonstration (Unsplash). */
export default function Credits() {
  return (
    <Section id="credits" surtitre="Merci" titre="Crédits" accent="photos." principal intro="Photos de démonstration issues d'Unsplash (licence gratuite), en attendant les photos du salon.">
      <ul className="grid gap-2 text-sm sm:grid-cols-2">
        {CREDITS_PHOTOS.map((c) => (
          <li key={c.photo} className="flex flex-wrap gap-x-2">
            <span className="text-encre-douce">{c.photo} :</span>
            <a href={c.page} target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-ligne underline-offset-4 hover:text-accent">
              photo de {c.auteur}
            </a>
            <span className="text-encre-douce">sur Unsplash</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
