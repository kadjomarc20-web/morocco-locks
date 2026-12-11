import { ArrowUpRight } from "lucide-react";
import { salon } from "@/content/salon";
import { liensMenu } from "@/content/navigation";
import { lignesHoraires } from "@/lib/horaires";
import type { Infos } from "@/types/salon";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer({ infos }: { infos: Infos }) {
  return (
    <footer className="ton-espresso pt-14 pb-24 text-sm md:pb-12">
      <Container className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-encre-douce">{salon.slogan}.</p>
          <ul className="mt-4 flex gap-4">
            {[["Instagram", infos.instagram_url], ["TikTok", infos.tiktok_url]].map(([nom, url]) => url && (
              <li key={nom}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-semibold hover:text-accent">
                  {nom} <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Pied de page">
          <p className="font-bold">Le site</p>
          <ul className="mt-1">
            {liensMenu.map((l) => (
              <li key={l.href}><a href={l.href} className="inline-flex min-h-11 items-center text-encre-douce hover:text-accent">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-bold">Horaires</p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-encre-douce">
            {lignesHoraires().map((l) => (
              <div key={l.jour} className="contents"><dt>{l.jour}</dt><dd>{l.texte}</dd></div>
            ))}
          </dl>
        </div>
      </Container>
      <Container className="mt-12 flex flex-wrap justify-between gap-2 border-t border-ligne pt-6 text-xs text-encre-douce">
        <p>© {new Date().getFullYear()} {salon.nom} · {salon.ville}</p>
        <p>Fait avec soin à Fès · <a href="/credits" className="underline underline-offset-4 hover:text-accent">Crédits photos</a></p>
      </Container>
    </footer>
  );
}
