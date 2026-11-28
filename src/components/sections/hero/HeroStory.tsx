"use client";

import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import type { ChapitreHero } from "@/content/hero";
import { reglagesHero } from "./reglages";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scène fixée à l'écran : le scroll fait défiler les chapitres (fondu croisé + zoom lent
 * de la photo, texte qui monte). Aucun rendu React pendant le scroll : on écrit directement
 * les styles (fluide même sur un petit téléphone). Sans JS / mouvement réduit : liste simple (CSS).
 * Repris de StoryStage (Maison Fassi), adapté en hero.
 */
export function HeroStory({ chapitres, entete, actions }: { chapitres: ChapitreHero[]; entete: React.ReactNode; actions: React.ReactNode }) {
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
      const local = clamp(x - i);
      const img = images.current[i];
      const txt = textes.current[i];
      if (img) {
        img.style.opacity = String(o);
        img.style.transform = `scale(${(zoomDepart + (zoomArrivee - zoomDepart) * local).toFixed(4)})`;
      }
      if (txt) {
        // Le texte sortant s'efface avant l'arrivée du suivant : jamais deux textes superposés
        const t = clamp((o - 0.5) * 2);
        txt.style.opacity = String(t);
        txt.style.transform = `translateY(${((1 - t) * (x < i + 0.5 ? 20 : -20)).toFixed(1)}px)`;
        txt.setAttribute("aria-hidden", t < 0.5 ? "true" : "false");
      }
    });
    if (barre.current) barre.current.style.transform = `scaleX(${p.toFixed(4)})`;
    if (compteur.current) compteur.current.textContent = String(Math.min(n, Math.round(p * (n - 1)) + 1)).padStart(2, "0");
  });

  return (
    <div ref={piste} className="story-track" style={{ "--n": n } as React.CSSProperties}>
      <div className="story-sticky">
        <div className="mx-auto grid w-full max-w-6xl gap-5 px-5 py-4 md:px-8 md:py-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Photos superposées (décoratives : chaque chapitre a aussi sa photo dans la liste) */}
          <div aria-hidden className="story-frame relative overflow-hidden rounded-[2rem] bg-fond-rose lg:order-2 lg:col-span-6 lg:col-start-7">
            {chapitres.map((c, i) => (
              <div key={c.id} ref={(el) => { images.current[i] = el; }} className="story-img absolute inset-0 will-change-transform">
                <Image src={c.image.src} alt="" fill loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
              </div>
            ))}
            <span className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-white/40" />
          </div>

          <div className="lg:order-1 lg:col-span-6">
            {entete}
            <ol className="story-texts mt-4 lg:mt-6">
              {chapitres.map((c, i) => (
                <li key={c.id} ref={(el) => { textes.current[i] = el; }} className="story-text">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{c.surtitre}</p>
                  <p className="mt-3 font-titre text-[1.9rem] leading-[1.05] font-medium text-balance sm:text-5xl lg:text-6xl">{c.titre}</p>
                  <p className="mt-3 max-w-md text-base text-encre-douce text-pretty sm:text-lg lg:mt-4">{c.texte}</p>
                  <figure className="story-inline mt-6">
                    <Image src={c.image.src} alt={c.image.alt} width={900} height={1125} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/5] w-full rounded-[2rem] object-cover" />
                  </figure>
                </li>
              ))}
            </ol>
            <div className="mt-5 lg:mt-8">{actions}</div>
            <div aria-hidden className="story-progress mt-5 max-w-sm lg:mt-8 items-center gap-4 text-xs font-semibold text-encre-douce">
              <span><span ref={compteur}>01</span> / {String(n).padStart(2, "0")}</span>
              <span className="relative h-0.5 flex-1 overflow-hidden rounded bg-ligne">
                <span ref={barre} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
