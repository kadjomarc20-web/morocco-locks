import { textesPrestations } from "@/content/accueil";
import { Section } from "@/components/ui/Section";
import { CartesPrestations } from "./CartesPrestations";

/** « Nos prestations » : 3 grandes cartes photo (Femmes / Hommes / Mèches) qui ouvrent la galerie filtrée. */
export function Prestations() {
  const { cartes, ...titres } = textesPrestations;
  return (
    <Section id="prestations" {...titres}>
      <CartesPrestations cartes={cartes} />
    </Section>
  );
}
