import { MapPin, Phone } from "lucide-react";
import { noteHoraires, salon } from "@/content/salon";
import { textesInfos } from "@/content/accueil";
import { lignesHoraires } from "@/lib/horaires";
import { lienWhatsApp, messageBonjour } from "@/lib/whatsapp";
import type { Infos as InfosSalon } from "@/types/salon";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { StatutOuverture } from "@/components/layout/StatutOuverture";

/** Adresse, téléphone, horaires et carte Google Maps (chargée seulement quand on arrive dessus). */
export function Infos({ infos }: { infos: InfosSalon }) {
  const recherche = encodeURIComponent(`${salon.nom} ${salon.ville}`);
  return (
    <Section id="infos" surtitre={textesInfos.surtitre} titre={textesInfos.titre} rose>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="rounded-[1.5rem] bg-fond-carte p-6 ombre-douce md:p-8">
          <StatutOuverture />
          <address className="mt-6 space-y-4 not-italic">
            <p className="flex gap-3"><MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden /><span>{infos.adresse ?? salon.ville}</span></p>
            <p className="flex gap-3"><Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden /><a href={`tel:${infos.telephone.replace(/\s/g, "")}`} className="font-semibold hover:text-accent">{infos.telephone}</a></p>
          </address>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 border-t border-ligne pt-6 text-sm">
            {lignesHoraires().map((l) => <div key={l.jour} className="contents"><dt className="font-semibold">{l.jour}</dt><dd className="text-encre-douce">{l.texte}</dd></div>)}
          </dl>
          <p className="mt-4 text-sm text-encre-douce">{noteHoraires}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={lienWhatsApp(infos.whatsapp, messageBonjour)} nouvelOnglet><WhatsAppIcon className="size-4" /> WhatsApp</Button>
            {infos.maps_url && <Button href={infos.maps_url} nouvelOnglet variante="contour"><MapPin className="size-4" aria-hidden /> Itinéraire</Button>}
          </div>
        </div>
        <iframe
          title={`Carte : ${salon.nom} à ${salon.ville}`}
          src={`https://www.google.com/maps?q=${recherche}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-80 w-full rounded-[1.5rem] border-0 ombre-douce lg:h-full"
        />
      </div>
    </Section>
  );
}
