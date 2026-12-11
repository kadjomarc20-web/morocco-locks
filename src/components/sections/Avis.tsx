import { Star } from "lucide-react";
import { avis } from "@/content/accueil";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

export function Avis() {
  return (
    <Section id="avis" surtitre={avis.surtitre} titre={avis.titre} accent={avis.accent} ton="espresso">
      {!avis.verifies && (
        <p className="mb-6 inline-flex rounded-full border border-dashed border-accent px-4 py-1.5 text-sm font-semibold text-accent">
          Exemples d&apos;avis, à remplacer par de vrais avis clients
        </p>
      )}
      <ul className="grid gap-6 md:grid-cols-3">
        {avis.liste.map((a, i) => (
          <li key={a.nom}>
            <Reveal delai={i * 100} className="h-full">
              <figure className="flex h-full flex-col rounded-[1.5rem] bg-fond-carte p-6 ombre-douce">
                <p role="img" className="flex gap-0.5 text-or" aria-label={`${a.note} étoiles sur 5`}>
                  {Array.from({ length: a.note }, (_, k) => <Star key={k} className="size-4 fill-current" aria-hidden />)}
                </p>
                <blockquote className="mt-4 flex-1 font-titre text-xl leading-snug">« {a.texte} »</blockquote>
                <figcaption className="mt-5 text-sm font-bold text-encre-douce">{a.nom}</figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
