// Génère supabase/seed.sql à partir de src/content/catalogue-demo.json (source unique de la démo).
// Usage : npm run seed:sql
import { readFileSync, writeFileSync } from "node:fs";

const demo = JSON.parse(readFileSync(new URL("../src/content/catalogue-demo.json", import.meta.url), "utf8"));
const q = (v) => (v === null || v === undefined ? "null" : `'${String(v).replaceAll("'", "''")}'`);
const n = (v) => (v === null || v === undefined ? "null" : Number(v));
const lignes = ["-- Généré par scripts/generate-seed.mjs — ne pas modifier à la main.", "begin;"];

demo.coiffures.forEach((c, i) =>
  lignes.push(
    `insert into public.coiffures (nom, description, categorie, image_url, duree, prix_min, mis_en_avant, ordre) values ` +
      `(${q(c.nom)}, ${q(c.description)}, ${q(c.categorie)}, ${q(c.image)}, ${q(c.duree)}, ${n(c.prix_min)}, ${!!c.vedette}, ${i});`,
  ),
);
demo.produits.forEach((p, i) =>
  lignes.push(
    `insert into public.produits (nom, description, prix, image_url, mis_en_avant, ordre) values ` +
      `(${q(p.nom)}, ${q(p.description)}, ${n(p.prix)}, ${q(p.image)}, ${!!p.vedette}, ${i});`,
  ),
);
const f = demo.infos;
lignes.push(
  `insert into public.infos_salon (id, telephone, whatsapp, adresse, maps_url, instagram_url, tiktok_url) values ` +
    `(1, ${q(f.telephone)}, ${q(f.whatsapp)}, ${q(f.adresse)}, ${q(f.maps_url)}, ${q(f.instagram_url)}, ${q(f.tiktok_url)}) on conflict (id) do nothing;`,
  "commit;",
);

writeFileSync(new URL("../supabase/seed.sql", import.meta.url), lignes.join("\n") + "\n");
console.log(`seed.sql généré : ${demo.coiffures.length} coiffures, ${demo.produits.length} produits.`);
