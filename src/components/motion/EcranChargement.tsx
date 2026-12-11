"use client";

import { useEffect, useState } from "react";
import { CLE_INTRO } from "@/lib/scripts-tete";
import { reglagesChargement } from "./reglages-chargement";

/**
 * Écran de chargement : sur fond rose, la tresse du logo se dessine, le nom apparaît,
 * puis l'écran remonte comme un rideau. Une fois par visite (onglet), passable d'un toucher.
 * Animé en CSS pur (globals.css → « ÉCRAN DE CHARGEMENT ») : il joue dès l'affichage, même avant JavaScript.
 * Jamais affiché si déjà vu pendant la visite ou si le téléphone demande moins d'animations.
 */
export function EcranChargement() {
  const [fini, setFini] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "vue") return;
    try {
      sessionStorage.setItem(CLE_INTRO, "1");
    } catch {}
    const terminer = () => setFini(true);
    const t = setTimeout(terminer, reglagesChargement.dureeTotaleMs + 100);
    // Le visiteur pressé passe l'écran : toucher, molette, défilement ou touche du clavier
    const evenements = ["pointerdown", "wheel", "touchmove", "keydown"] as const;
    evenements.forEach((ev) => window.addEventListener(ev, terminer, { once: true, passive: true }));
    return () => {
      clearTimeout(t);
      evenements.forEach((ev) => window.removeEventListener(ev, terminer));
    };
  }, []);

  if (fini) return null;

  return (
    <div aria-hidden className="chargement motif-tresse">
      <div className="flex flex-col items-center gap-5">
        <svg viewBox="0 0 24 32" className="chargement-tresse h-20 w-14 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path pathLength="1" d="M8 2c8 4 8 8 0 12s-8 8 0 12" />
          <path pathLength="1" d="M16 2c-8 4-8 8 0 12s8 8 0 12" />
          <circle cx="12" cy="30" r="1.6" fill="currentColor" stroke="none" className="chargement-perle" />
        </svg>
        <p className="chargement-nom font-titre text-3xl text-encre">
          Morocco <span className="italic text-accent">Locks</span>
        </p>
      </div>
    </div>
  );
}
