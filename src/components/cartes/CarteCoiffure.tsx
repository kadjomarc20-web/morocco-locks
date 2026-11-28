import Image from "next/image";
import { Clock, Heart } from "lucide-react";
import { nomCategorie } from "@/content/categories";
import { formatPrixDes } from "@/lib/prix";
import { lienWhatsApp, messageCoiffure } from "@/lib/whatsapp";
import type { Coiffure } from "@/types/salon";
import { Badge } from "@/components/ui/Badge";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Une coiffure de la galerie : photo, nom, durée, prix « dès », bouton WhatsApp. */
export function CarteCoiffure({ coiffure, whatsapp }: { coiffure: Coiffure; whatsapp: string }) {
  return (
    <article className="group ombre-douce flex flex-col overflow-hidden rounded-[1.5rem] bg-fond-carte">
      <div className="relative aspect-[4/3] overflow-hidden bg-fond-rose sm:aspect-[4/5]">
        {coiffure.image_url && (
          <Image
            src={coiffure.image_url}
            alt={`${coiffure.nom} — réalisation Morocco Locks à Fès`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        <Badge className="absolute top-3 left-3 backdrop-blur">{nomCategorie(coiffure.categorie)}</Badge>
        {coiffure.mis_en_avant && (
          <Badge ton="accent" className="absolute top-3 right-3 gap-1">
            <Heart className="size-3 fill-current" aria-hidden /> Coup de cœur
          </Badge>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-titre text-2xl font-medium">{coiffure.nom}</h3>
          <p className="shrink-0 text-sm font-bold text-accent">{formatPrixDes(coiffure.prix_min)}</p>
        </div>
        {coiffure.description && <p className="mt-2 text-sm text-encre-douce">{coiffure.description}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          {coiffure.duree ? (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-encre-douce"><Clock className="size-3.5" aria-hidden />{coiffure.duree}</p>
          ) : <span />}
          <a
            href={lienWhatsApp(whatsapp, messageCoiffure(coiffure.nom))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ligne px-4 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
          >
            <WhatsAppIcon className="size-4" /> Je veux ça
            <span className="sr-only"> : {coiffure.nom}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
