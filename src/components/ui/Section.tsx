import { Sparkle } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Reveal } from "@/components/motion/Reveal";

export type TonSection = "clair" | "rose" | "espresso";

const tons: Record<TonSection, string> = {
  clair: "bg-fond",
  rose: "motif-tresse bg-fond-rose",
  espresso: "ton-espresso", // bloc foncé : couleurs réajustées dans globals.css
};

type Props = {
  id: string;
  /** Petite étiquette en pastille au-dessus du titre (« Nos prestations ✦ ») */
  surtitre: string;
  /** Grand titre haut et serré */
  titre: string;
  /** 2e ligne du titre, en rose (facultative) */
  accent?: string;
  intro?: string;
  /** Fond : crème, rose poudré ou bloc espresso */
  ton?: TonSection;
  /** Titre principal de la page (h1) : pour les pages dont c'est la seule section, comme /boutique */
  principal?: boolean;
  /** Contenu à droite du titre sur grand écran (bouton, pagination…) */
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

/** Une section de la page : ancre, fond, titre (pastille + grand titre + intro) puis contenu. */
export function Section({ id, surtitre, titre, accent, intro, ton = "clair", principal, aside, className, children }: Props) {
  const Titre = principal ? "h1" : "h2";
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={cn("py-20 md:py-28", tons[ton], className)}>
      <Container>
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-fond-carte/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-encre ombre-douce">
              {surtitre}
              <Sparkle className="size-3 fill-current text-rose-titre" aria-hidden />
            </p>
            <Titre id={`${id}-titre`} className="mt-5 font-display text-5xl leading-[0.95] uppercase text-balance md:text-7xl">
              {titre}
              {accent && <span className="block text-rose-titre">{accent}</span>}
            </Titre>
            {intro && <p className="mt-5 max-w-2xl text-lg text-encre-douce text-pretty">{intro}</p>}
          </div>
          {aside}
        </Reveal>
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}
