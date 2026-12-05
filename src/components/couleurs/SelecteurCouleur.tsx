"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Check } from "lucide-react";
import { COULEURS, type CouleurMeche } from "@/content/couleurs";
import { formatPrix } from "@/lib/prix";
import { lienWhatsApp } from "@/lib/whatsapp";
import { salon } from "@/content/salon";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TressesDessinees } from "./TressesDessinees";

const fond = (c: CouleurMeche) => (c.fin ? `linear-gradient(160deg, ${c.teinte} 35%, ${c.fin})` : c.teinte);
const variables = (c: CouleurMeche) =>
  ({ "--m-teinte": c.teinte, "--m-ombre": c.ombre, "--m-fin": c.fin ?? c.teinte, "--m-fin-ombre": c.fin ? c.ombre : c.ombre } as CSSProperties);

/**
 * « Essayez une couleur » : on touche une pastille, les tresses (et le fond de la scène)
 * prennent la couleur, son nom et son prix s'affichent. Dessin SVG tant qu'il n'y a pas de photo ;
 * avec `photo` dans content/couleurs.ts, la vraie photo de chaque couleur s'affiche à la place.
 */
export function SelecteurCouleur({ whatsapp }: { whatsapp: string }) {
  const [choix, setChoix] = useState<CouleurMeche>(COULEURS[2]);
  const message = `Bonjour ${salon.nom} ! J'aimerais des mèches « ${choix.nom} » (réf. ${choix.reference}). Vous en avez en ce moment ?`;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center" style={variables(choix)}>
      <div className="couleur-scene relative aspect-[4/3] overflow-hidden rounded-[2rem] ombre-douce sm:aspect-[5/4] lg:aspect-[4/5]">
        {choix.photo ? (
          <Image key={choix.id} src={choix.photo} alt={`Tresses en ${choix.nom}`} fill sizes="(min-width: 1024px) 560px, 100vw" className="couleur-photo object-cover" />
        ) : (
          <TressesDessinees className="couleur-tresses absolute inset-0 size-full" />
        )}
        {/* Reflet qui balaie la scène à chaque nouvelle couleur */}
        <span key={`reflet-${choix.id}`} aria-hidden className="couleur-reflet" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a1215]/75 to-transparent p-5 pt-16 text-[#fffbfa] sm:p-6 sm:pt-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f2b5c2]">Réf. {choix.reference}</p>
          <p key={choix.id} className="couleur-nom font-display text-4xl uppercase sm:text-5xl md:text-6xl" aria-live="polite">{choix.nom}</p>
        </div>
      </div>

      <div className="min-w-0">
        <p id="couleurs-legende" className="text-sm font-semibold text-encre-douce">Touchez une couleur</p>
        <div role="radiogroup" aria-labelledby="couleurs-legende" className="-mx-5 mt-3 flex gap-3 overflow-x-auto px-5 pt-2 pb-2 sm:mx-0 sm:mt-4 sm:grid sm:grid-cols-7 sm:gap-x-3 sm:gap-y-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {COULEURS.map((c) => {
            const actif = c.id === choix.id;
            return (
              <button
                key={c.id}
                type="button"
                role="radio"
                aria-checked={actif}
                onClick={() => setChoix(c)}
                className="group flex w-16 shrink-0 cursor-pointer flex-col items-center gap-2 text-center sm:w-auto"
              >
                <span
                  className={cn("relative grid size-14 place-items-center rounded-full transition-transform duration-300 group-hover:scale-110", actif ? "scale-110 outline-2 outline-offset-3 outline-encre" : "ring-1 ring-encre/25")}
                  style={{ background: fond(c) }}
                >
                  {actif && <Check className="size-5 text-white drop-shadow" aria-hidden />}
                </span>
                <span className={cn("text-xs leading-tight", actif ? "font-bold text-encre" : "text-encre-douce")}>{c.nom}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-5 rounded-[1.5rem] bg-fond-carte p-6 ombre-douce sm:mt-8">
          <p className="text-sm text-encre-douce">Mèches « {choix.nom} », réf. {choix.reference}</p>
          <p className="mt-1 font-display text-4xl text-accent">{formatPrix(choix.prix)} <span className="font-sans text-sm font-semibold text-encre-douce">le paquet</span></p>
          <Button href={lienWhatsApp(whatsapp, message)} nouvelOnglet taille="lg" className="mt-5 w-full sm:w-auto">
            <WhatsAppIcon className="size-5" /> Je veux cette couleur
          </Button>
          <p className="mt-3 text-xs text-encre-douce">Rendu indicatif : la couleur exacte se voit au salon.</p>
        </div>
      </div>
    </div>
  );
}
