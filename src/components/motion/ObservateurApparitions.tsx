"use client";

import { useEffect } from "react";

/** Un seul observateur pour toute la page : ajoute « is-visible » aux [data-reveal] qui entrent à l'écran. */
export function ObservateurApparitions() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entrees) =>
        entrees.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-visible");
          obs.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -60px 0px" },
    );
    document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return null;
}
