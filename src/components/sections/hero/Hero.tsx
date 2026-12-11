import { CalendarHeart } from "lucide-react";
import { chapitresHero } from "@/content/hero";
import { salon } from "@/content/salon";
import { Button } from "@/components/ui/Button";
import { StatutOuverture } from "@/components/layout/StatutOuverture";
import { HeroStory } from "./HeroStory";
import { BadgeTournant } from "./BadgeTournant";

/** Section d'accueil plein écran : titre principal (pour Google) + chapitres photo/texte qui défilent au scroll. */
export function Hero() {
  return (
    <section aria-labelledby="hero-titre" className="relative overflow-x-clip">
      <HeroStory
        chapitres={chapitresHero}
        badge={<BadgeTournant />}
        entete={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1 id="hero-titre" className="text-sm font-semibold text-[#fffbfa]/90">
              {salon.nom} · Salon de tresses à {salon.ville}
            </h1>
            <span className="hidden sm:block"><StatutOuverture className="text-[#fffbfa]/90" /></span>
          </div>
        }
        actions={
          <div className="flex flex-wrap gap-3">
            <Button href="#rendez-vous" taille="lg">
              <CalendarHeart className="size-5" aria-hidden /> Prendre rendez-vous
            </Button>
            <span className="hidden sm:block"><Button href="#coiffures" variante="clair" taille="lg">Voir les coiffures</Button></span>
          </div>
        }
      />
    </section>
  );
}
