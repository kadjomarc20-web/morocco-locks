"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { textesPrestations } from "@/content/accueil";
import { useDefilementAuto } from "@/hooks/useDefilementAuto";
import { EVENEMENT_FILTRE } from "./GalerieCoiffures";

type Carte = (typeof textesPrestations)["cartes"][number];

/** 🎬 Vitesse du défilement : petit = plus lent (pixels par seconde) */
const VITESSE = 28;
const REPRISE_MS = 4000;

const bouton = "grid size-11 cursor-pointer place-items-center rounded-full border border-ligne transition-colors hover:border-accent hover:text-accent";

/**
 * Les grandes cartes FEMMES / HOMMES / MÈCHES, en carrousel qui défile doucement tout seul,
 * en boucle (deux copies de la liste). Pause au survol, au toucher ou avec le bouton.
 * Au toucher d'une carte : la galerie se filtre et la page descend jusqu'à elle.
 */
export function CartesPrestations({ cartes }: { cartes: readonly Carte[] }) {
  const piste = useRef<HTMLDivElement>(null);
  const copie = useRef<HTMLUListElement>(null);
  const { enPause, basculerPause, pousser, gestes } = useDefilementAuto(piste, { vitesse: VITESSE, repriseMs: REPRISE_MS });

  // La copie sert seulement à la boucle : visible et cliquable, mais hors du clavier et des lecteurs d'écran
  useEffect(() => {
    copie.current?.querySelectorAll("a").forEach((a) => a.setAttribute("tabindex", "-1"));
  }, []);

  const liste = (estCopie: boolean) => (
    <ul ref={estCopie ? copie : undefined} aria-hidden={estCopie || undefined} className="flex shrink-0 gap-4 pr-4">
      {cartes.map((c) => (
        <li key={c.mot} data-carte className="w-[78vw] max-w-[22rem] shrink-0 md:w-[22rem]">
          <a
            href="#coiffures"
            onClick={() => window.dispatchEvent(new CustomEvent(EVENEMENT_FILTRE, { detail: c.filtre }))}
            className="group relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-espresso ombre-douce"
          >
            <Image src={c.image} alt="" fill sizes="(min-width: 768px) 352px, 78vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1a1215]/85 via-[#1a1215]/25 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[#fffbfa] md:p-6">
              <span>
                <span className="block font-display text-6xl leading-none uppercase md:text-7xl">{c.mot}</span>
                <span className="mt-2 block max-w-[16rem] text-sm text-[#fffbfa]/85">{c.texte}</span>
              </span>
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f2b5c2] text-[#3b2621] transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="size-5" />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div className="mb-5 flex justify-end gap-2">
        <button type="button" onClick={() => pousser(-1)} aria-label="Carte précédente" className={bouton}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" onClick={basculerPause} aria-pressed={enPause} aria-label={enPause ? "Reprendre le défilement" : "Mettre le défilement en pause"} className={`${bouton} motion-reduce:hidden`}>
          {enPause ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
        </button>
        <button type="button" onClick={() => pousser(1)} aria-label="Carte suivante" className={bouton}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
      <div
        ref={piste}
        {...gestes}
        role="region"
        aria-label="Nos prestations (défilement automatique)"
        className="carrousel-auto -mx-5 flex overflow-x-auto px-5 pb-2 md:mx-0 md:px-0"
      >
        {liste(false)}
        {liste(true)}
      </div>
    </div>
  );
}
