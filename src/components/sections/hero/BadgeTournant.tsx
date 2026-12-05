/**
 * Badge rond qui tourne (inspiration « LUXE ») : texte en cercle autour d'une pastille rose.
 * Lien vers la galerie. Ne tourne pas si le téléphone demande moins d'animations (globals.css → « BADGE »).
 */
export function BadgeTournant() {
  const texte = "Nouveaux modèles · cette saison · Nouveaux modèles · cette saison · ";
  return (
    <a
      href="#coiffures"
      aria-label="Nouveaux modèles : voir la galerie"
      className="badge-tournant absolute top-16 right-5 z-20 grid size-24 place-items-center md:top-auto md:right-8 md:bottom-28 md:size-36"
    >
      <svg viewBox="0 0 120 120" aria-hidden className="badge-texte absolute inset-0 size-full">
        <defs>
          <path id="badge-cercle" d="M60 60 m-47 0 a47 47 0 1 1 94 0 a47 47 0 1 1 -94 0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="none" stroke="#fffbfa" strokeOpacity="0.5" />
        <text fill="#fffbfa" fontSize="9.2" fontWeight="700" letterSpacing="2.2" style={{ textTransform: "uppercase" }}>
          <textPath href="#badge-cercle">{texte}</textPath>
        </text>
      </svg>
      <span aria-hidden className="grid size-[58%] place-items-center rounded-full bg-[#f2b5c2] text-center font-display text-sm leading-none text-[#3b2621] uppercase md:text-xl">
        Nouveaux
        <br />
        modèles
      </span>
    </a>
  );
}
