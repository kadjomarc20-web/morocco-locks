import Image from "next/image";
import { MessageCircleQuestion } from "lucide-react";
import { textesTarifs } from "@/content/accueil";
import { CATEGORIES } from "@/content/categories";
import { formatPrixDes } from "@/lib/prix";
import { lienWhatsApp, messageBonjour } from "@/lib/whatsapp";
import type { Coiffure } from "@/types/salon";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

/**
 * Tableau des prix, par catégorie (inspiration « Amorella »). Construit à partir des coiffures
 * de l'admin : un prix changé dans l'admin change ici aussi, rien à saisir deux fois.
 */
export function Tarifs({ coiffures, whatsapp }: { coiffures: Coiffure[]; whatsapp: string }) {
  const { aide, intro, ...titres } = textesTarifs;
  return (
    <Section id="tarifs" {...titres} ton="rose">
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="grid gap-8 rounded-[2rem] bg-fond-carte p-6 ombre-douce sm:grid-cols-2 md:p-8 xl:grid-cols-3">
          {CATEGORIES.map((cat, i) => {
            const liste = coiffures.filter((c) => c.categorie === cat.id);
            if (liste.length === 0) return null;
            return (
              <div key={cat.id}>
                <h3 className="flex items-baseline gap-3 font-display text-3xl uppercase">
                  <span className="font-sans text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {cat.nom}
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {liste.map((c) => (
                    <div key={c.id} className="flex items-baseline gap-2">
                      <dt className="min-w-0 font-semibold">{c.nom}</dt>
                      <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-encre-douce/40" />
                      <dd className="shrink-0 font-bold whitespace-nowrap text-accent">{formatPrixDes(c.prix_min)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
        <aside className="ton-espresso flex flex-col overflow-hidden rounded-[2rem] ombre-douce">
          <div className="relative aspect-[16/9] lg:aspect-auto lg:flex-1">
            <Image src="/images/coiffures/box-braids.webp" alt="" fill sizes="(min-width: 1024px) 320px, 100vw" className="object-cover" />
          </div>
          <div className="p-6">
            <MessageCircleQuestion className="size-6 text-accent" aria-hidden />
            <h3 className="mt-3 font-display text-3xl leading-none uppercase">{aide.titre}</h3>
            <p className="mt-2 text-sm text-encre-douce">{aide.texte}</p>
            <Button href={lienWhatsApp(whatsapp, `${messageBonjour}J'hésite sur la coiffure, pouvez-vous me conseiller ?`)} nouvelOnglet className="mt-5 w-full">
              {aide.bouton}
            </Button>
          </div>
        </aside>
      </div>
      <p className="mt-6 max-w-2xl text-sm text-encre-douce">{intro}</p>
    </Section>
  );
}
