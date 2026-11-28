import type { Coiffure } from "@/types/salon";
import { Section } from "@/components/ui/Section";
import { FormulaireRendezVous } from "@/components/reservation/FormulaireRendezVous";

export function RendezVous({ coiffures, whatsapp }: { coiffures: Coiffure[]; whatsapp: string }) {
  return (
    <Section id="rendez-vous" surtitre="Rendez-vous" titre="Réservez votre moment" intro="Choisissez une coiffure et un jour : votre demande part sur WhatsApp, avec la photo de votre modèle.">
      <FormulaireRendezVous whatsapp={whatsapp} coiffures={coiffures.map((c) => c.nom)} />
    </Section>
  );
}
