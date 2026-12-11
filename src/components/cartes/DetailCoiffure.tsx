"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { CalendarHeart, Clock, X } from "lucide-react";
import { nomCategorie } from "@/content/categories";
import { formatPrixDes } from "@/lib/prix";
import { lienWhatsApp, messageCoiffure } from "@/lib/whatsapp";
import type { Coiffure } from "@/types/salon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const ANCRE = "#voir-coiffure";

/**
 * Le détail d'une coiffure : panneau qui monte du bas sur téléphone, fenêtre centrée sur grand écran.
 * <dialog> natif : Échap ferme, le focus reste dedans. Le geste « retour » du téléphone ferme aussi
 * (une entrée #voir-coiffure est ajoutée à l'historique, intégrée au routeur de Next).
 */
export function DetailCoiffure({ coiffure, whatsapp, onFermer }: { coiffure: Coiffure | null; whatsapp: string; onFermer: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!coiffure || !d) return;
    if (!d.open) d.showModal();
    if (location.hash !== ANCRE) history.pushState(null, "", ANCRE);
    const retour = () => {
      if (location.hash !== ANCRE) d.close();
    };
    window.addEventListener("popstate", retour);
    return () => window.removeEventListener("popstate", retour);
  }, [coiffure]);

  /** Ferme, puis descend au formulaire de rendez-vous avec cette coiffure déjà choisie. */
  function versRendezVous(nom: string) {
    ref.current?.close();
    setTimeout(() => {
      const choix = document.querySelector<HTMLSelectElement>('select[name="coiffure"]');
      if (choix && [...choix.options].some((o) => o.value === nom)) choix.value = nom;
      document.getElementById("rendez-vous")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  }

  function fermee() {
    if (location.hash === ANCRE) history.back(); // fermé par la croix, Échap ou le fond : on retire l'entrée
    onFermer();
  }

  return (
    <dialog
      ref={ref}
      onClose={fermee}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()} // toucher le fond ferme
      aria-labelledby="detail-coiffure-titre"
      className="detail-coiffure m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-[2rem] bg-fond-carte p-0 text-encre backdrop:bg-[#1a1215]/60 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-lg sm:rounded-[2rem]"
    >
      {coiffure && (
        <article>
          <div className="relative aspect-[4/3] bg-fond-rose">
            {coiffure.image_url && <Image src={coiffure.image_url} alt={`${coiffure.nom} — réalisation Morocco Locks`} fill sizes="(min-width: 640px) 512px, 100vw" className="object-cover" />}
            <button type="button" onClick={() => ref.current?.close()} aria-label="Fermer" className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-fond-carte/90 backdrop-blur hover:text-accent">
              <X className="size-5" aria-hidden />
            </button>
            <span aria-hidden className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/70 sm:hidden" />
          </div>
          <div className="p-6 sm:p-8">
            <Badge>{nomCategorie(coiffure.categorie)}</Badge>
            <h3 id="detail-coiffure-titre" className="mt-3 font-titre text-3xl font-medium">{coiffure.nom}</h3>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="font-bold text-accent">{formatPrixDes(coiffure.prix_min)}</span>
              {coiffure.duree && <span className="inline-flex items-center gap-1.5 text-encre-douce"><Clock className="size-4" aria-hidden />{coiffure.duree}</span>}
            </p>
            {coiffure.description && <p className="mt-4 text-encre-douce">{coiffure.description}</p>}
            <p className="mt-4 text-sm text-encre-douce">Vous avez un modèle précis ? Envoyez-moi la photo, on en parle ensemble.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button href={lienWhatsApp(whatsapp, messageCoiffure(coiffure.nom))} nouvelOnglet>
                <WhatsAppIcon className="size-4" /> Je veux ça
              </Button>
              <Button type="button" variante="contour" onClick={() => versRendezVous(coiffure.nom)}>
                <CalendarHeart className="size-4" aria-hidden /> Rendez-vous
              </Button>
            </div>
          </div>
        </article>
      )}
    </dialog>
  );
}
