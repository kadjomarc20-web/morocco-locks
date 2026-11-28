"use client";

import { useEffect, useRef, useState } from "react";
import { liensMenu } from "@/content/navigation";

/** Menu du téléphone : bouton « tourbillon » (3 traits → croix) qui déplie les liens sous la barre. */
export function MenuMobile() {
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);

  // Échap ferme le menu et rend la main au bouton
  useEffect(() => {
    if (!ouvert) return;
    const touche = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    };
    document.addEventListener("keydown", touche);
    return () => document.removeEventListener("keydown", touche);
  }, [ouvert]);

  return (
    <div className="md:hidden">
      <button
        ref={bouton}
        type="button"
        onClick={() => setOuvert((o) => !o)}
        aria-expanded={ouvert}
        aria-controls="menu-mobile"
        aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
        className="grid size-11 cursor-pointer place-items-center"
      >
        {/* Zone à toucher 44 × 44 px, dessin 28 px. Les traits prennent la couleur du texte. */}
        <span aria-hidden className={`relative block size-7 ${ouvert ? "toggle-btn" : ""}`}>
          <span
            className="absolute top-1/2 left-0 -mt-px block h-0.5 w-7 rounded bg-current transition-all duration-500
              before:absolute before:h-0.5 before:w-7 before:left-0 before:-translate-y-2.5 before:rounded before:bg-current before:transition-all before:duration-500 before:content-['']
              after:absolute after:h-0.5 after:w-7 after:left-0 after:translate-y-2.5 after:rounded after:bg-current after:transition-all after:duration-500 after:content-['']"
          />
        </span>
      </button>
      {ouvert && (
        <ul id="menu-mobile" className="animate-ouvrir-menu absolute inset-x-0 top-full border-b border-ligne bg-fond px-5 pb-4 shadow-lg">
          {liensMenu.map((l) => (
            <li key={l.href} className="border-b border-ligne">
              <a href={l.href} onClick={() => setOuvert(false)} className="flex min-h-12 items-center text-base font-semibold">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-3">
            <a href="#rendez-vous" onClick={() => setOuvert(false)} className="flex min-h-12 items-center justify-center rounded-full bg-accent font-semibold text-sur-accent">
              Prendre rendez-vous
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}
