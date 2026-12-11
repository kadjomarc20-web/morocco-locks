import data from "@/content/catalogue-demo.json";
import { infosParDefaut } from "@/content/salon";
import type { CategorieId } from "@/content/categories";
import type { DonneesSalon } from "@/types/salon";

/** Données construites depuis content/catalogue-demo.json, utilisées tant que Supabase n'est pas branché. */
export function getDonneesDemo(): DonneesSalon {
  return {
    coiffures: data.coiffures.map((c, i) => ({
      id: `demo-c${i}`,
      nom: c.nom,
      description: c.description,
      categorie: c.categorie as CategorieId,
      image_url: c.image,
      duree: c.duree,
      prix_min: c.prix_min,
      visible: true,
      mis_en_avant: Boolean("vedette" in c && c.vedette),
      ordre: i,
    })),
    produits: data.produits.map((p, i) => ({
      id: `demo-p${i}`,
      nom: p.nom,
      description: p.description,
      prix: p.prix,
      image_url: p.image,
      en_stock: true,
      visible: true,
      mis_en_avant: Boolean("vedette" in p && p.vedette),
      ordre: i,
    })),
    infos: infosParDefaut,
  };
}
