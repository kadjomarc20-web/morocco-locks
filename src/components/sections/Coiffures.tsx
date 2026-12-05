import { textesCoiffures } from "@/content/accueil";
import type { Coiffure } from "@/types/salon";
import { Section } from "@/components/ui/Section";
import { GalerieCoiffures } from "./GalerieCoiffures";

export function Coiffures({ coiffures, whatsapp }: { coiffures: Coiffure[]; whatsapp: string }) {
  return (
    <Section id="coiffures" {...textesCoiffures} ton="rose">
      <GalerieCoiffures coiffures={coiffures} whatsapp={whatsapp} />
    </Section>
  );
}
