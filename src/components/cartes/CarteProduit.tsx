import Image from "next/image";
import { formatPrix } from "@/lib/prix";
import { lienWhatsApp, messageProduit } from "@/lib/whatsapp";
import type { Produit } from "@/types/salon";
import { Badge } from "@/components/ui/Badge";

/** Un produit de la boutique : photo, nom, prix, disponibilité, demande WhatsApp. */
/** `niveau` : h3 sous une section de l'accueil, h2 sur la page /boutique (ordre des titres). */
export function CarteProduit({ produit, whatsapp, niveau = "h3" }: { produit: Produit; whatsapp: string; niveau?: "h2" | "h3" }) {
  const Titre = niveau;
  return (
    <article className="ombre-douce flex flex-col overflow-hidden rounded-[1.5rem] bg-fond-carte">
      <div className="relative aspect-square bg-fond-rose">
        {produit.image_url && (
          <Image src={produit.image_url} alt={produit.nom} fill sizes="(min-width: 1024px) 270px, 50vw" className={`object-cover ${produit.en_stock ? "" : "opacity-50 grayscale"}`} />
        )}
        {!produit.en_stock && <Badge className="absolute top-3 left-3">Bientôt de retour</Badge>}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <Titre className="font-semibold">{produit.nom}</Titre>
        {produit.description && <p className="mt-1 text-sm text-encre-douce">{produit.description}</p>}
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <p className="font-bold text-accent">{formatPrix(produit.prix)}</p>
          <a
            href={lienWhatsApp(whatsapp, messageProduit(produit.nom))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold underline decoration-ligne underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            Demander<span className="sr-only"> : {produit.nom}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
