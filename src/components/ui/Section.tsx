import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  id: string;
  surtitre: string;
  titre: string;
  intro?: string;
  /** Fond rose poudré (une section sur deux) */
  rose?: boolean;
  /** Titre principal de la page (h1) : pour les pages dont c'est la seule section, comme /boutique */
  principal?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Une section de la page : ancre, fond, titre (surtitre + h2 + intro) puis contenu. */
export function Section({ id, surtitre, titre, intro, rose, principal, className, children }: Props) {
  const Titre = principal ? "h1" : "h2";
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={cn("py-20 md:py-28", rose && "motif-tresse bg-fond-rose", className)}>
      <Container>
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">
            <span aria-hidden className="h-px w-8 bg-or" />
            {surtitre}
          </p>
          <Titre id={`${id}-titre`} className="mt-3 font-titre text-4xl leading-tight font-medium text-balance md:text-5xl">{titre}</Titre>
          {intro && <p className="mt-4 text-lg text-encre-douce text-pretty">{intro}</p>}
        </Reveal>
        <div className="mt-12">{children}</div>
      </Container>
    </section>
  );
}
