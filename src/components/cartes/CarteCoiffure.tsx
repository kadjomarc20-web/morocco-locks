import Image from "next/image";
import { Heart } from "lucide-react";
import { nomCategorie } from "@/content/categories";
import { formatPrixDes } from "@/lib/prix";
import type { Coiffure } from "@/types/salon";
import { Badge } from "@/components/ui/Badge";

/**
 * Une coiffure de la galerie, en version compacte (2 par ligne sur téléphone) :
 * photo, nom, prix. Toute la carte est un bouton qui ouvre le détail (DetailCoiffure).
 */
export function CarteCoiffure({ coiffure, onOuvrir }: { coiffure: Coiffure; onOuvrir: () => void }) {
  return (
    <button
      type="button"
      onClick={onOuvrir}
      aria-haspopup="dialog"
      className="group ombre-douce flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.25rem] bg-fond-carte text-left sm:rounded-[1.5rem]"
    >
      <span className="relative block aspect-[4/5] w-full overflow-hidden bg-fond-rose">
        {coiffure.image_url && (
          <Image
            src={coiffure.image_url}
            alt={`${coiffure.nom} — réalisation Morocco Locks à Fès`}
            fill
            sizes="(min-width: 1024px) 360px, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        <Badge className="absolute top-2 left-2 text-[0.7rem] sm:top-3 sm:left-3 sm:text-xs">{nomCategorie(coiffure.categorie)}</Badge>
        {coiffure.mis_en_avant && (
          <Badge ton="accent" className="absolute top-2 right-2 gap-1 px-2 sm:top-3 sm:right-3 sm:px-2.5">
            <Heart className="size-3 fill-current" aria-hidden />
            <span className="sr-only sm:not-sr-only">Coup de cœur</span>
          </Badge>
        )}
      </span>
      <span className="flex flex-1 flex-col gap-1 p-3 sm:p-5">
        <span className="font-titre text-lg leading-tight font-medium sm:text-2xl">{coiffure.nom}</span>
        <span className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="text-sm font-bold text-accent">{formatPrixDes(coiffure.prix_min)}</span>
          <span className="hidden text-sm font-semibold text-encre-douce underline decoration-ligne underline-offset-4 group-hover:text-accent sm:inline">Voir le détail</span>
        </span>
      </span>
    </button>
  );
}
