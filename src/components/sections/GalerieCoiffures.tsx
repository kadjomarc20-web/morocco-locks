"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { CATEGORIES, type CategorieId } from "@/content/categories";
import type { Coiffure } from "@/types/salon";
import { cn } from "@/lib/cn";
import { CarteCoiffure } from "@/components/cartes/CarteCoiffure";
import { DetailCoiffure } from "@/components/cartes/DetailCoiffure";

type Filtre = "tout" | CategorieId;

/** Envoyé par les cartes « Nos prestations » pour ouvrir la galerie sur une catégorie. */
export const EVENEMENT_FILTRE = "filtre-coiffures";

/** Filtres Tout / Femmes / Hommes / Mèches + grille (2 par ligne sur téléphone) + détail au toucher. */
export function GalerieCoiffures({ coiffures, whatsapp }: { coiffures: Coiffure[]; whatsapp: string }) {
  const [filtre, setFiltre] = useState<Filtre>("tout");
  const [ouverte, setOuverte] = useState<Coiffure | null>(null);
  useEffect(() => {
    const ecouter = (e: Event) => setFiltre((e as CustomEvent<Filtre>).detail);
    window.addEventListener(EVENEMENT_FILTRE, ecouter);
    return () => window.removeEventListener(EVENEMENT_FILTRE, ecouter);
  }, []);
  const filtres = [{ id: "tout" as const, court: "Tout" }, ...CATEGORIES.filter((c) => coiffures.some((x) => x.categorie === c.id))];
  const liste = filtre === "tout" ? coiffures : coiffures.filter((c) => c.categorie === filtre);

  return (
    <>
      <div role="group" aria-label="Filtrer les coiffures" className="flex flex-wrap gap-2">
        {filtres.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filtre === f.id}
            onClick={() => setFiltre(f.id)}
            className={cn(
              "min-h-11 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors",
              filtre === f.id ? "bg-encre text-fond" : "bg-fond-carte text-encre hover:text-accent ombre-douce",
            )}
          >
            {f.court}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{liste.length} coiffure(s) affichée(s)</p>
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {liste.map((c, i) => (
          // La clé change avec le filtre : les cartes rejouent leur apparition
          <li key={`${filtre}-${c.id}`} className="carte-galerie" style={{ "--i": i } as CSSProperties}>
            <CarteCoiffure coiffure={c} onOuvrir={() => setOuverte(c)} />
          </li>
        ))}
      </ul>
      <DetailCoiffure coiffure={ouverte} whatsapp={whatsapp} onFermer={() => setOuverte(null)} />
    </>
  );
}
