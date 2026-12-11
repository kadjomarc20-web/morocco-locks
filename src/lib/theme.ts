import { CLE_THEME } from "./scripts-tete";

export type Theme = "light" | "dark";

/** Thème affiché en ce moment (posé sur <html data-theme> par le script de tête). */
export const themeActuel = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

/** Prévient React quand le thème change (même depuis un autre onglet ou le réglage du téléphone). */
export function abonnerTheme(rappel: () => void) {
  const obs = new MutationObserver(rappel);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}

/** Applique et mémorise un thème. La barre du navigateur (theme-color) suit. */
export function appliquerTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(CLE_THEME, theme);
  } catch {}
  const fond = getComputedStyle(document.documentElement).getPropertyValue("--fond").trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", fond));
}

/**
 * Change de thème avec un cercle qui s'étend depuis (x, y) — View Transitions du navigateur.
 * Sans support, au clavier ou en mouvement réduit : changement instantané.
 */
export function basculerTheme(x: number, y: number, anime: boolean) {
  const suivant: Theme = themeActuel() === "dark" ? "light" : "dark";
  const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!anime || reduit || !document.startViewTransition) return appliquerTheme(suivant);

  const rayon = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => appliquerTheme(suivant));
  transition.ready.then(() =>
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rayon}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
    ),
  );
}
