// Prépare les photos pour le site : WebP léger, 1400 px max (2000 px pour le hero, plein écran).
// Usage : déposer les photos dans photos-brutes/<dossier>/ puis `npm run photos`.
//   photos-brutes/hero/modele.jpg      -> public/images/hero/modele.webp
//   photos-brutes/coiffures/knotless.jpg -> public/images/coiffures/knotless.webp
// Garder les mêmes noms que les visuels provisoires pour les remplacer sans toucher au code :
// la liste complète des dossiers et des noms est dans docs/08-photos.md.
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const SOURCE = "photos-brutes";
const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

if (!existsSync(SOURCE)) {
  console.log(`Créez le dossier ${SOURCE}/ (avec hero/, coiffures/ ou produits/ dedans) et déposez-y les photos.`);
  process.exit(0);
}
for (const dossier of readdirSync(SOURCE).filter((d) => statSync(join(SOURCE, d)).isDirectory())) {
  const sortie = join("public/images", dossier);
  mkdirSync(sortie, { recursive: true });
  for (const fichier of readdirSync(join(SOURCE, dossier)).filter((f) => /\.(jpe?g|png|webp|heic|avif)$/i.test(f))) {
    const nom = `${slug(basename(fichier, extname(fichier)))}.webp`;
    const info = await sharp(join(SOURCE, dossier, fichier))
      .rotate() // respecte l'orientation du téléphone
      .resize({ width: dossier === "hero" ? 2000 : 1400, height: dossier === "hero" ? 2000 : 1400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(join(sortie, nom));
    console.log(`${dossier}/${fichier} -> ${sortie}/${nom} (${Math.round(info.size / 1024)} Ko)`);
  }
}
