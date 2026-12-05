"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { textesPrestations } from "@/content/accueil";
import { EVENEMENT_FILTRE } from "./GalerieCoiffures";

type Carte = (typeof textesPrestations)["cartes"][number];

/**
 * Le mot en très grand sur la photo, une flèche rose. Au toucher : la galerie se filtre
 * (événement « filtre-coiffures ») et la page descend jusqu'à elle. Sur téléphone, défilement horizontal.
 */
export function CartesPrestations({ cartes }: { cartes: readonly Carte[] }) {
  return (
    <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
      {cartes.map((c) => (
        <li key={c.mot} className="w-[78%] shrink-0 snap-start md:w-auto">
          <a
            href="#coiffures"
            onClick={() => window.dispatchEvent(new CustomEvent(EVENEMENT_FILTRE, { detail: c.filtre }))}
            className="group relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-espresso ombre-douce"
          >
            <Image src={c.image} alt="" fill sizes="(min-width: 768px) 33vw, 78vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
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
}
