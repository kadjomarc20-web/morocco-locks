"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

type Options = {
  /** Pixels par seconde (petit = lent, pour laisser le temps de lire) */
  vitesse: number;
  /** Reprise automatique après un geste (ms) */
  repriseMs: number;
};

/**
 * Fait défiler lentement, en boucle, un conteneur à défilement horizontal qui contient
 * DEUX copies de la même liste (repris de Zenab Glass, sans bibliothèque).
 * Le doigt, la molette et les flèches restent utilisables : à chaque geste, pause puis reprise.
 * Arrêt complet si « réduire les animations », hors de l'écran, au survol, ou avec le bouton pause.
 */
export function useDefilementAuto(ref: RefObject<HTMLDivElement | null>, { vitesse, repriseMs }: Options) {
  const [enPause, setEnPause] = useState(false);
  const pause = useRef(false);
  const survol = useRef(false);
  const visible = useRef(false);
  const repriseA = useRef(0);
  const pos = useRef(0);

  useEffect(() => {
    pause.current = enPause;
  }, [enPause]);

  // Largeur d'une copie = distance entre le début des deux listes
  const largeurBoucle = () => {
    const [a, b] = ref.current?.children ?? [];
    return a && b ? (b as HTMLElement).offsetLeft - (a as HTMLElement).offsetLeft : 0;
  };
  // Passé la première copie, on recule d'une copie (invisible à l'œil)
  const boucler = useCallback((el: HTMLDivElement) => {
    const l = largeurBoucle();
    if (!l) return 0;
    const d = el.scrollLeft >= l ? -l : el.scrollLeft <= 0 ? l : 0;
    if (d) el.scrollLeft += d;
    return d;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduit = matchMedia("(prefers-reduced-motion: reduce)");
    const obs = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.2 });
    obs.observe(el);
    let frame = 0;
    let avant = performance.now();
    const tick = (t: number) => {
      const delta = Math.min(t - avant, 100);
      avant = t;
      const repos = reduit.matches || !visible.current || pause.current || survol.current || t < repriseA.current;
      // Écart : la personne a fait défiler elle-même
      if (repos || Math.abs(el.scrollLeft - pos.current) > 2) pos.current = el.scrollLeft;
      if (!repos) {
        // Position gardée avec décimales : scrollLeft est arrondi au pixel
        pos.current += (vitesse * delta) / 1000;
        el.scrollLeft = pos.current;
        pos.current += boucler(el);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      obs.disconnect();
    };
  }, [ref, vitesse, boucler]);

  const attendre = useCallback(() => {
    repriseA.current = performance.now() + repriseMs;
  }, [repriseMs]);

  /** Flèches : avance ou recule d'environ une carte */
  const pousser = (sens: 1 | -1) => {
    const el = ref.current;
    const carte = el?.querySelector<HTMLElement>("[data-carte]");
    if (!el || !carte) return;
    attendre();
    el.scrollBy({ left: sens * (carte.offsetWidth + 16), behavior: "smooth" });
  };

  const gestes = {
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") survol.current = true;
    },
    onPointerLeave: () => {
      survol.current = false;
    },
    onPointerDown: attendre,
    onWheel: attendre,
    onTouchStart: attendre,
    onFocus: attendre,
    onScroll: (e: React.UIEvent<HTMLDivElement>) => {
      pos.current += boucler(e.currentTarget);
    },
  };

  return { enPause, basculerPause: () => setEnPause((p) => !p), pousser, gestes };
}
