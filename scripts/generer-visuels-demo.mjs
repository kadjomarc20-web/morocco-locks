// Génère les VISUELS PROVISOIRES (tresses stylisées aux couleurs du site) en attendant les vraies photos.
// Usage : node scripts/generer-visuels-demo.mjs  — à ne relancer que pour refaire les visuels de démo.
import { copyFileSync, mkdirSync } from "node:fs";
import sharp from "sharp";

const PALETTES = [
  ["#f6d6dc", "#9e2a4b", "#5a1830"],
  ["#fbe3e7", "#b8893f", "#7f1f3b"],
  ["#efc9d1", "#2b1a20", "#9e2a4b"],
  ["#f9dde2", "#6b2a3f", "#d98aa0"],
  ["#f3d0d7", "#3b2128", "#b8893f"],
];

/** Une natte : deux brins qui s'entrecroisent le long d'une courbe. */
function natte(x, largeur, hauteur, couleur, ombre, phase, epaisseur) {
  const pts = (signe) => {
    const p = [];
    for (let y = -40; y <= hauteur + 40; y += 12) {
      const dx = Math.sin(y / 46 + phase) * largeur * signe + Math.sin(y / 210 + phase) * 14;
      p.push(`${(x + dx).toFixed(1)},${y}`);
    }
    return p.join(" ");
  };
  return `<polyline points="${pts(1)}" fill="none" stroke="${ombre}" stroke-width="${epaisseur}" stroke-linecap="round" opacity=".9"/>
          <polyline points="${pts(-1)}" fill="none" stroke="${couleur}" stroke-width="${epaisseur}" stroke-linecap="round"/>`;
}

function visuel(largeur, hauteur, graine, label) {
  const etiquette = label
    ? `<rect x="${largeur / 2 - 130}" y="${hauteur - 96}" width="260" height="48" rx="24" fill="#fffbfa" opacity=".9"/>
    <text x="50%" y="${hauteur - 64}" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#2b1a20">${label}</text>`
    : "";
  const [fond, brin, brin2] = PALETTES[graine % PALETTES.length];
  const nb = 5 + (graine % 4);
  const pas = largeur / nb;
  let nattes = "";
  for (let i = 0; i < nb; i++) {
    nattes += natte(pas * (i + 0.5), pas * 0.22, hauteur, brin, brin2, i * 1.3 + graine, pas * 0.32);
  }
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${largeur}" height="${hauteur}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${fond}"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
      <radialGradient id="l" cx=".3" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <g opacity=".92">${nattes}</g>
    <rect width="100%" height="100%" fill="url(#l)"/>
    ${etiquette}
  </svg>`);
}

const lots = {
  hero: ["modele", "femmes", "hommes", "meches"],
  coiffures: ["box-braids", "knotless", "nattes-collees", "fulani", "locks", "twists", "nattes-homme", "tissage", "crochet"],
  produits: ["meches-xpression", "meches-ombre", "huile", "mousse"],
};
// Hero : paysage plein écran, sans étiquette (le texte du hero est posé dessus)
const formats = { hero: [1920, 1200], coiffures: [900, 1125], produits: [800, 800] };

let graine = 0;
for (const [dossier, noms] of Object.entries(lots)) {
  mkdirSync(`public/images/${dossier}`, { recursive: true });
  const [w, h] = formats[dossier];
  for (const nom of noms) {
    await sharp(visuel(w, h, graine++, dossier === "hero" ? "" : "Photo à venir")).webp({ quality: 82 }).toFile(`public/images/${dossier}/${nom}.webp`);
  }
  console.log(`${dossier} : ${noms.length} visuels`);
}

// Avant / après : l'« avant » provisoire = le visuel de la coiffure en gris, un peu flou
mkdirSync("public/images/avant-apres", { recursive: true });
for (const [i, nom] of ["knotless", "locks", "fulani"].entries()) {
  await sharp(`public/images/coiffures/${nom}.webp`).greyscale().blur(6).modulate({ brightness: 1.05 }).webp({ quality: 75 }).toFile(`public/images/avant-apres/avant-${i + 1}.webp`);
}
console.log("avant-apres : 3 visuels");

// Dossiers qui reprennent un visuel existant (à remplacer chacun par sa propre photo, voir docs/08-photos.md)
const copies = {
  "avant-apres/apres-1": "coiffures/knotless", "avant-apres/apres-2": "coiffures/locks", "avant-apres/apres-3": "coiffures/fulani",
  "instagram/1": "coiffures/box-braids", "instagram/2": "coiffures/fulani", "instagram/3": "coiffures/twists", "instagram/4": "coiffures/nattes-collees", "instagram/5": "coiffures/crochet",
  "prestations/femmes": "coiffures/knotless", "prestations/hommes": "coiffures/locks", "prestations/meches": "coiffures/tissage",
  "tarifs/conseil": "coiffures/box-braids",
};
for (const [cible, source] of Object.entries(copies)) {
  mkdirSync(`public/images/${cible.split("/")[0]}`, { recursive: true });
  copyFileSync(`public/images/${source}.webp`, `public/images/${cible}.webp`);
}
console.log(`copies : ${Object.keys(copies).length} visuels`);
