import { etapes } from "@/content/accueil";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

export function Etapes() {
  return (
    <Section id="etapes" surtitre={etapes.surtitre} titre={etapes.titre} accent={etapes.accent}>
      <ol className="grid gap-6 md:grid-cols-3">
        {etapes.liste.map((e, i) => (
          <li key={e.titre}>
            <Reveal delai={i * 100} className="h-full rounded-[1.5rem] bg-fond-carte p-6 ombre-douce">
              <span className="font-titre text-5xl font-medium italic text-accent">{i + 1}</span>
              <h3 className="mt-4 text-lg font-bold">{e.titre}</h3>
              <p className="mt-2 text-encre-douce">{e.texte}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
