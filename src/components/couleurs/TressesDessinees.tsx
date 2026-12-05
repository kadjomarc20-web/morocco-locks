// Tresses dessinées (SVG) qui prennent la couleur choisie : 6 nattes de 2 brins entrelacés,
// un reflet clair et une perle au bout. Couleurs passées en variables CSS (--m-teinte, --m-ombre,
// --m-fin) : le changement de couleur est une simple transition CSS (globals.css → « COULEURS »).

const L = 600;
const H = 760;
const NATTES = 6;

/** Points d'un brin : sinusoïde le long de la natte (même dessin que les visuels de démo). */
function brin(x: number, ampli: number, phase: number, sens: 1 | -1) {
  const pts: string[] = [];
  for (let y = 40; y <= H - 70; y += 10) {
    const dx = Math.sin(y / 38 + phase) * ampli * sens + Math.sin(y / 190 + phase) * 10;
    pts.push(`${(x + dx).toFixed(1)},${y}`);
  }
  return pts.join(" ");
}

export function TressesDessinees({ className }: { className?: string }) {
  const pas = L / NATTES;
  return (
    <svg viewBox={`0 0 ${L} ${H}`} className={className} aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="meche-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" className="meche-stop-teinte" />
          <stop offset="1" className="meche-stop-fin" />
        </linearGradient>
        <linearGradient id="meche-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.35" className="meche-stop-ombre" />
          <stop offset="1" className="meche-stop-fin-ombre" />
        </linearGradient>
      </defs>
      {/* Raie et départ des nattes */}
      <path d={`M0 0 H${L} V44 Q${L / 2} 70 0 44 Z`} className="meche-racine" />
      {Array.from({ length: NATTES }, (_, i) => {
        const x = pas * (i + 0.5);
        const ep = pas * 0.34;
        const phase = i * 1.3;
        return (
          <g key={i}>
            <polyline points={brin(x, pas * 0.2, phase, 1)} fill="none" stroke="url(#meche-b)" strokeWidth={ep} strokeLinecap="round" />
            <polyline points={brin(x, pas * 0.2, phase, -1)} fill="none" stroke="url(#meche-a)" strokeWidth={ep} strokeLinecap="round" />
            <polyline points={brin(x - ep * 0.18, pas * 0.2, phase, -1)} fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth={ep * 0.18} strokeLinecap="round" />
            <circle cx={x} cy={H - 52} r={ep * 0.42} className="meche-perle" />
          </g>
        );
      })}
    </svg>
  );
}
