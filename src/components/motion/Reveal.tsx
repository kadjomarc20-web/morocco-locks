import type { CSSProperties, ReactNode } from "react";

/**
 * Fait apparaître son contenu en glissant vers le haut quand il entre à l'écran.
 * Sans bibliothèque : un attribut data-reveal + CSS (globals.css → « APPARITIONS »),
 * activé par ObservateurApparitions. Sans JavaScript, le contenu est simplement visible.
 * `delai` en millisecondes (cascade de cartes).
 */
export function Reveal({ children, delai = 0, className }: { children: ReactNode; delai?: number; className?: string }) {
  return (
    <div data-reveal className={className} style={delai ? ({ "--d": `${delai}ms` } as CSSProperties) : undefined}>
      {children}
    </div>
  );
}
