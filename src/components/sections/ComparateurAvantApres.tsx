"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeftRight } from "lucide-react";
import { PAIRES_AVANT_APRES } from "@/content/avant-apres";

const pastille = "absolute top-4 rounded-full bg-[#f2b5c2] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#3b2621]";

/**
 * Avant / après : on fait glisser la barre (doigt, souris ou flèches du clavier) pour comparer.
 * Le curseur est un vrai <input type="range"> invisible posé sur la photo : accessible et sans bibliothèque.
 */
export function ComparateurAvantApres() {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const paire = PAIRES_AVANT_APRES[index];
  const n = PAIRES_AVANT_APRES.length;
  const aller = (d: number) => {
    setIndex((i) => (i + d + n) % n);
    setPosition(50);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
      <figure className="relative aspect-[4/5] select-none overflow-hidden rounded-[2rem] bg-fond-carte sm:aspect-[16/10]">
        <Image src={paire.apres} alt={`Après : ${paire.titre}`} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image src={paire.avant} alt={`Avant : ${paire.titre}`} fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
        </div>
        <span className={`${pastille} left-4`}>Avant</span>
        <span className={`${pastille} right-4`}>Après</span>
        <span aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/90" style={{ left: `${position}%` }}>
          <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-white text-[#3b2621] shadow-lg">
            <ChevronsLeftRight className="size-5" />
          </span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Comparer avant et après : ${paire.titre}`}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
        <figcaption className="absolute bottom-4 left-4 rounded-full bg-[#1a1215]/70 px-4 py-2 text-sm font-semibold text-white backdrop-blur">{paire.titre}</figcaption>
      </figure>
      <div className="flex items-center gap-4 lg:flex-col lg:items-start">
        <p className="font-display text-2xl tabular-nums" aria-live="polite">
          {String(index + 1).padStart(2, "0")} <span className="text-encre-douce">— {String(n).padStart(2, "0")}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" onClick={() => aller(-1)} aria-label="Transformation précédente" className="grid size-11 cursor-pointer place-items-center rounded-full border border-ligne hover:border-accent hover:text-accent">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" onClick={() => aller(1)} aria-label="Transformation suivante" className="grid size-11 cursor-pointer place-items-center rounded-full border border-ligne hover:border-accent hover:text-accent">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
