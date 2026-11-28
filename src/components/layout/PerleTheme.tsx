"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { abonnerTheme, basculerTheme, themeActuel } from "@/lib/theme";

const CLE_INDICE = "ml-perle-vue";

/**
 * Le bouton du mode sombre, façon « cordon de lampe » : une petite cordelette tressée
 * pend de la barre de menu avec une perle au bout. On tire la perle → le thème change
 * dans un cercle qui part de la perle. Perle d'encre le jour (« éteindre »), perle dorée la nuit (« rallumer »).
 * Styles : globals.css → « PERLE DU THÈME ».
 */
export function PerleTheme() {
  const theme = useSyncExternalStore(abonnerTheme, themeActuel, () => null);
  const perle = useRef<HTMLSpanElement>(null);
  const corde = useRef<HTMLSpanElement>(null);
  const sombre = theme === "dark";
  // Indice « Tirez-moi » : une seule fois par navigateur, après l'écran de chargement
  const [indice, setIndice] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem(CLE_INDICE)) return;
      localStorage.setItem(CLE_INDICE, "1");
    } catch {
      return;
    }
    const montrer = setTimeout(() => setIndice(true), 2200);
    const cacher = setTimeout(() => setIndice(false), 7200);
    return () => {
      clearTimeout(montrer);
      clearTimeout(cacher);
    };
  }, []);

  function tirer(e: MouseEvent<HTMLButtonElement>) {
    setIndice(false);
    const clavier = e.detail === 0; // Entrée / Espace : pas d'animation (changement immédiat)
    const r = perle.current?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : innerWidth - 40;
    const y = r ? r.top + r.height / 2 : 32;
    if (clavier) return basculerTheme(x, y, false);
    // Petite secousse de la cordelette, puis le thème bascule quand la perle remonte
    corde.current?.classList.remove("perle-tiree");
    void corde.current?.offsetWidth; // relance l'animation même en cliquant vite
    corde.current?.classList.add("perle-tiree");
    setTimeout(() => basculerTheme(x, y, true), 160);
  }

  return (
    <span className="relative flex h-14 shrink-0 self-start">
    <button
      type="button"
      onClick={tirer}
      aria-pressed={theme === null ? undefined : sombre}
      aria-label="Mode sombre"
      title={sombre ? "Tirer la perle pour rallumer" : "Tirer la perle pour passer en mode sombre"}
      className="perle-bouton relative h-14 w-9 cursor-pointer"
    >
      <span ref={corde} aria-hidden className="perle-corde" onAnimationEnd={(e) => e.currentTarget.classList.remove("perle-tiree")}>
        <span className="perle-fil" />
        <span ref={perle} className={`perle ${sombre ? "perle-or" : ""}`} />
      </span>
    </button>
    {/* Hors du bouton : le nom du bouton reste « Mode sombre » pour les lecteurs d'écran */}
    {indice && (
      <span aria-hidden className="perle-indice">
        {sombre ? "Tirez-moi pour rallumer" : "Tirez-moi pour la nuit"}
      </span>
    )}
    </span>
  );
}
