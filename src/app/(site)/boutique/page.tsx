import type { Metadata } from "next";
import { getDonneesSalon } from "@/lib/donnees";
import { textesBoutique } from "@/content/accueil";
import { salon } from "@/content/salon";
import { Section } from "@/components/ui/Section";
import { CarteProduit } from "@/components/cartes/CarteProduit";
import { Couleurs } from "@/components/sections/Couleurs";

export const metadata: Metadata = {
  title: "Boutique : mèches et produits",
  description: `Mèches pour tresses (essayez les couleurs en ligne), tissages et produits d'entretien disponibles chez ${salon.nom}, salon de tresses à ${salon.ville}.`,
  alternates: { canonical: "/boutique" },
};

export default async function Boutique() {
  const { produits, infos } = await getDonneesSalon();
  const visibles = produits.filter((p) => p.visible);
  return (
    <>
    <Section id="boutique" {...textesBoutique} principal>
      {visibles.length === 0 ? (
        <p className="text-encre-douce">Les produits arrivent bientôt. Demandez sur WhatsApp ce qui est disponible.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {visibles.map((p) => <li key={p.id}><CarteProduit produit={p} whatsapp={infos.whatsapp} niveau="h2" /></li>)}
        </ul>
      )}
    </Section>
    {/* Le même sélecteur que sur l'accueil : essayer la couleur avant de commander */}
    <Couleurs whatsapp={infos.whatsapp} ton="rose" />
    </>
  );
}
