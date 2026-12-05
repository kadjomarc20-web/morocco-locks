import type { Coiffure } from "@/types/salon";
import { Section } from "@/components/ui/Section";
import { textesRendezVous } from "@/content/accueil";
import { FormulaireRendezVous } from "@/components/reservation/FormulaireRendezVous";

export function RendezVous({ coiffures, whatsapp }: { coiffures: Coiffure[]; whatsapp: string }) {
  return (
    <Section id="rendez-vous" {...textesRendezVous} ton="rose">
      <FormulaireRendezVous whatsapp={whatsapp} coiffures={coiffures.map((c) => c.nom)} />
    </Section>
  );
}
