import { Star } from "lucide-react";
import { avis } from "@/content/accueil";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

export function Avis() {
  return (
    <Section id="avis" surtitre={avis.surtitre} titre={avis.titre} rose>
      <ul className="grid gap-6 md:grid-cols-3">
        {avis.liste.map((a, i) => (
          <li key={a.nom}>
            <Reveal delai={i * 0.1} className="h-full">
              <figure className="flex h-full flex-col rounded-[1.5rem] bg-fond-carte p-6 ombre-douce">
                <p className="flex gap-0.5 text-or" aria-label={`${a.note} étoiles sur 5`}>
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
