import { ArrowRight } from "lucide-react";
import { textesBoutique } from "@/content/accueil";
import type { Produit } from "@/types/salon";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CarteProduit } from "@/components/cartes/CarteProduit";

/** Aperçu de la boutique sur l'accueil : produits mis en avant + lien vers /boutique. */
export function BoutiqueApercu({ produits, whatsapp }: { produits: Produit[]; whatsapp: string }) {
  if (produits.length === 0) return null;
  return (
    <Section id="boutique" {...textesBoutique}>
      <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {produits.map((p) => <li key={p.id}><CarteProduit produit={p} whatsapp={whatsapp} /></li>)}
      </ul>
      <Button href="/boutique" variante="contour" className="mt-10">
        Toute la boutique <ArrowRight className="size-4" aria-hidden />
      </Button>
    </Section>
  );
}
