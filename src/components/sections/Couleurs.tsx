import { textesCouleurs } from "@/content/accueil";
import { Section, type TonSection } from "@/components/ui/Section";
import { SelecteurCouleur } from "@/components/couleurs/SelecteurCouleur";

/** « Essayez une couleur » : le sélecteur de couleur de mèches (accueil et boutique). */
export function Couleurs({ whatsapp, ton = "clair" }: { whatsapp: string; ton?: TonSection }) {
  return (
    <Section id="couleurs" {...textesCouleurs} ton={ton}>
      <SelecteurCouleur whatsapp={whatsapp} />
    </Section>
  );
}
