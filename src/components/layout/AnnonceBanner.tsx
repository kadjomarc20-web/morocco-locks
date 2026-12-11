import { Megaphone } from "lucide-react";

/** Bandeau d'annonce en haut du site (activé depuis l'admin : fermeture exceptionnelle, promo…). */
export function AnnonceBanner({ texte }: { texte: string }) {
  return (
    <div role="status" className="bg-accent px-4 py-2 text-center text-sm font-semibold text-sur-accent">
      <Megaphone className="mr-2 inline size-4 align-[-2px]" aria-hidden />
      {texte}
    </div>
  );
}
