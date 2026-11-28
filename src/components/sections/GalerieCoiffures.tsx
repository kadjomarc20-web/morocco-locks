"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CATEGORIES, type CategorieId } from "@/content/categories";
import type { Coiffure } from "@/types/salon";
import { cn } from "@/lib/cn";
import { CarteCoiffure } from "@/components/cartes/CarteCoiffure";

type Filtre = "tout" | CategorieId;

/** Filtres Tout / Femmes / Hommes / Mèches + grille de coiffures (animée au changement). */
export function GalerieCoiffures({ coiffures, whatsapp }: { coiffures: Coiffure[]; whatsapp: string }) {
  const [filtre, setFiltre] = useState<Filtre>("tout");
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
      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {liste.map((c) => (
            <motion.li key={c.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
              <CarteCoiffure coiffure={c} whatsapp={whatsapp} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
