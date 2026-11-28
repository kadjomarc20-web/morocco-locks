import type { CategorieId } from "@/content/categories";

export type Coiffure = {
  id: string;
  nom: string;
  description: string | null;
  categorie: CategorieId;
  image_url: string | null;
  /** Durée indicative, texte libre : « 3 à 5 h » */
  duree: string | null;
  /** Prix « à partir de », en dirhams (null = sur devis) */
  prix_min: number | null;
  visible: boolean;
  mis_en_avant: boolean;
  ordre: number;
};

export type Produit = {
  id: string;
  nom: string;
  description: string | null;
  prix: number | null;
  image_url: string | null;
  en_stock: boolean;
  visible: boolean;
  mis_en_avant: boolean;
  ordre: number;
};

export type Infos = {
  telephone: string;
  whatsapp: string;
  adresse: string | null;
  maps_url: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  annonce: string | null;
  annonce_active: boolean;
};

export type DonneesSalon = { coiffures: Coiffure[]; produits: Produit[]; infos: Infos };
