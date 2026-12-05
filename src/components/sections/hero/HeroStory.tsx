"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import type { ChapitreHero } from "@/content/hero";
import { cn } from "@/lib/cn";
import { reglagesHero } from "./reglages";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Où le texte se pose sur la photo (grand écran). Sur téléphone : toujours en bas. */
const placements: Record<ChapitreHero["placement"], string> = {
  gauche: "lg:items-center lg:justify-start lg:text-left",
  droite: "lg:items-center lg:justify-end lg:text-right",
  centre: "lg:items-center lg:justify-center lg:text-center",
  "bas-gauche": "lg:items-end lg:justify-start lg:text-left",
};

/**
 * Hero plein écran : la photo occupe toute la scène, le texte est posé dessus.
 * Au scroll, la photo ET le texte changent ensemble (fondu croisé + zoom lent), et le texte
 * change de place d'un chapitre à l'autre. Aucun rendu React pendant le scroll : styles écrits
 * directement (fluide même sur un petit téléphone). Sans JS / mouvement réduit : une carte
 * photo par chapitre, les unes sous les autres (CSS, globals.css → « HERO »).
 */
export function HeroStory({ chapitres, entete, actions, badge }: { chapitres: ChapitreHero[]; entete: React.ReactNode; actions: React.ReactNode; badge?: React.ReactNode }) {
  const piste = useRef<HTMLDivElement>(null);
  const images = useRef<(HTMLDivElement | null)[]>([]);
  const textes = useRef<(HTMLLIElement | null)[]>([]);
  const barre = useRef<HTMLSpanElement>(null);
  const compteur = useRef<HTMLSpanElement>(null);
  const n = chapitres.length;
  const { fondu, zoomDepart, zoomArrivee } = reglagesHero;

  useScrollProgress(piste, (p) => {
    const x = p * (n - 1) + 0.5; // 0.5 = milieu du 1er chapitre au départ
    chapitres.forEach((_, i) => {
      const entree = i === 0 ? 1 : (x - i + fondu) / (2 * fondu);
      const sortie = i === n - 1 ? 1 : (i + 1 + fondu - x) / (2 * fondu);
      const o = clamp(Math.min(entree, sortie));
      const img = images.current[i];
      const txt = textes.current[i];
      if (img) {
        img.style.opacity = String(o);
        img.style.transform = `scale(${(zoomDepart + (zoomArrivee - zoomDepart) * clamp(x - i)).toFixed(4)})`;
      }
      if (txt) {
        // Le texte sortant s'efface avant l'arrivée du suivant : jamais deux textes superposés
        const t = clamp((o - 0.5) * 2);
        txt.style.opacity = String(t);
        txt.style.transform = `translateY(${((1 - t) * (x < i + 0.5 ? 28 : -28)).toFixed(1)}px)`;
        txt.setAttribute("aria-hidden", t < 0.5 ? "true" : "false");
      }
    });
    if (barre.current) barre.current.style.transform = `scaleX(${p.toFixed(4)})`;
    if (compteur.current) compteur.current.textContent = String(Math.min(n, Math.round(p * (n - 1)) + 1)).padStart(2, "0");
  });

  return (
    <div ref={piste} className="story-track" style={{ "--n": n } as React.CSSProperties}>
      <div className="story-sticky hero-scene relative overflow-hidden">
        {/* Les photos plein écran, superposées (décoratives : chaque chapitre a aussi sa photo en secours) */}
        <div aria-hidden className="hero-photos absolute inset-0">
          {chapitres.map((c, i) => (
            <div key={c.id} ref={(el) => { images.current[i] = el; }} className="story-img absolute inset-0 will-change-transform">
              <Image src={c.image.src} alt="" fill loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} sizes="100vw" className="object-cover" />
            </div>
          ))}
          <div className="hero-voile absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col px-5 py-5 md:px-8 md:py-10">
          {badge}
          {entete}
          <ol className="story-texts relative mt-4 flex-1">
            {chapitres.map((c, i) => (
              <li key={c.id} ref={(el) => { textes.current[i] = el; }} className={cn("story-text hero-chapitre items-end justify-start text-left", placements[c.placement])}>
                {/* Secours sans JS : la photo du chapitre derrière son texte */}
                <span className="story-inline">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="100vw" className="object-cover" />
                  <span className="hero-voile absolute inset-0" />
                </span>
                <div className="relative max-w-xl">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#f6b3c5]">{c.surtitre}</p>
                  <p className="mt-3 font-display text-[3.1rem] leading-[0.92] uppercase text-[#fffbfa] sm:text-7xl lg:text-8xl">
                    {c.titre}
                    <span className="block text-[#f2b5c2]">{c.accent}</span>
                  </p>
                  <p className={cn("mt-3 max-w-md text-base text-[#fffbfa]/85 text-pretty sm:text-lg lg:mt-5", c.placement === "droite" && "lg:ml-auto", c.placement === "centre" && "lg:mx-auto")}>{c.texte}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-5 lg:mt-8">
            {actions}
            <div aria-hidden className="story-progress w-full max-w-56 items-center gap-4 text-xs font-semibold text-[#fffbfa]/80">
              <span><span ref={compteur}>01</span> / {String(n).padStart(2, "0")}</span>
              <span className="relative h-0.5 flex-1 overflow-hidden rounded bg-white/25">
                <span ref={barre} className="absolute inset-0 origin-left scale-x-0 bg-[#f6b3c5]" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
