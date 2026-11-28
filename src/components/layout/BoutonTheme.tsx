"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { abonnerTheme, basculerTheme, themeActuel } from "@/lib/theme";

/**
 * Bouton du mode sombre : petite lune (le jour) / petit soleil (la nuit), icônes Lucide comme
 * dans les autres projets. Les deux icônes se croisent en tournant, et le nouveau thème
 * s'étend en cercle depuis le bouton. Au clavier ou en mouvement réduit : changement immédiat.
 */
export function BoutonTheme() {
  const theme = useSyncExternalStore(abonnerTheme, themeActuel, () => null);
  const sombre = theme === "dark";

  function basculer(e: MouseEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    basculerTheme(r.left + r.width / 2, r.top + r.height / 2, e.detail !== 0);
  }

  return (
    <button
      type="button"
      onClick={basculer}
      aria-pressed={theme === null ? undefined : sombre}
      aria-label="Mode sombre"
      title={sombre ? "Passer en mode clair" : "Passer en mode sombre"}
      className="theme-bouton relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-fond-rose"
    >
      <Moon className={`theme-icone size-5 ${sombre ? "theme-cachee" : ""}`} aria-hidden />
      <Sun className={`theme-icone size-5 text-or ${sombre ? "" : "theme-cachee"}`} aria-hidden />
    </button>
  );
}
