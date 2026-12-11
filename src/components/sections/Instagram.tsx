import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { textesInstagram } from "@/content/accueil";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

/** Bande « Sur Instagram » : les dernières réalisations + bouton Suivre (si le lien est renseigné dans l'admin). */
export function Instagram({ url }: { url: string | null }) {
  const { photos, bouton, ...titres } = textesInstagram;
  return (
    <Section
      id="instagram"
      {...titres}
      aside={url ? <Button href={url} nouvelOnglet variante="contour">{bouton} <ArrowUpRight className="size-4" aria-hidden /></Button> : undefined}
    >
      <ul tabIndex={0} aria-label="Dernières réalisations" className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
        {photos.map((p) => (
          <li key={p.src} className="relative aspect-[3/4] w-[42%] shrink-0 snap-start overflow-hidden rounded-[1.25rem] bg-fond-rose md:w-auto">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 20vw, 42vw" className="object-cover transition-transform duration-700 hover:scale-105" />
            {p.badge && <Badge ton="accent" className="absolute top-3 left-3">{p.badge}</Badge>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
