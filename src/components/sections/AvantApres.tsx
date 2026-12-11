import { textesAvantApres } from "@/content/accueil";
import { Section } from "@/components/ui/Section";
import { ComparateurAvantApres } from "./ComparateurAvantApres";

export function AvantApres() {
  return (
    <Section id="avant-apres" {...textesAvantApres} ton="espresso">
      <ComparateurAvantApres />
    </Section>
  );
}
