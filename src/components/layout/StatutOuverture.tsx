"use client";

import { useSyncExternalStore } from "react";
import { statutOuverture } from "@/lib/horaires";
import { cn } from "@/lib/cn";

// Recalculé chaque minute, dans le navigateur seulement (l'heure ne doit pas être figée par le serveur).
const abonner = (rappel: () => void) => {
  const id = setInterval(rappel, 60_000);
  return () => clearInterval(id);
};
const lire = () => {
  const s = statutOuverture(new Date());
  return `${s.ouvert ? 1 : 0}|${s.texte}`;
};

/** Pastille « Ouvert · ferme à 20h » / « Fermé · ouvre demain 9h », à l'heure de Fès. */
export function StatutOuverture({ className }: { className?: string }) {
  const valeur = useSyncExternalStore(abonner, lire, () => "");
  if (!valeur) return null;
  const [ouvert, texte] = valeur.split("|");
  return (
    <p className={cn("inline-flex items-center gap-2 text-sm font-semibold", className)}>
      <span className="relative flex size-2.5" aria-hidden>
        {ouvert === "1" && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />}
        <span className={cn("relative inline-flex size-2.5 rounded-full", ouvert === "1" ? "bg-emerald-500" : "bg-encre-douce/50")} />
      </span>
      {texte}
    </p>
  );
}
