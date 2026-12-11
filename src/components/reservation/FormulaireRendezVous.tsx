"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { aujourdhui, messageRendezVous, MOMENTS } from "@/lib/reservation";
import { lienWhatsApp } from "@/lib/whatsapp";
import { useErreurs } from "@/hooks/useErreurs";
import { Button } from "@/components/ui/Button";
import { ErreurChamp } from "@/components/ui/ErreurChamp";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const AUTRE = "Autre modèle (j'envoie une photo)";
const champ = "mt-1.5 w-full rounded-xl border border-ligne bg-fond px-3.5 py-3 text-base font-normal text-encre focus:border-accent";
const label = "block text-sm font-semibold";
const rien = () => () => {};

/** Demande de rendez-vous : prépare un message WhatsApp (aucune donnée n'est stockée sur le site). */
export function FormulaireRendezVous({ whatsapp, coiffures }: { whatsapp: string; coiffures: string[] }) {
  // Date du jour lue dans le navigateur seulement (le serveur ne doit pas figer une date)
  const jour = useSyncExternalStore(rien, aujourdhui, () => "");
  const { erreurs, verifier, aria, idErreur } = useErreurs("rdv");
  const [lien, setLien] = useState<string | null>(null);

  function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ok = verifier(e.currentTarget, {
      prenom: (v) => (v ? null : "Indiquez votre prénom."),
      date: (v) => (!v ? "Choisissez une date." : v < aujourdhui() ? "Choisissez une date à partir d'aujourd'hui." : null),
    });
    if (!ok) return;
    const f = new FormData(e.currentTarget);
    const url = lienWhatsApp(whatsapp, messageRendezVous({
      prenom: String(f.get("prenom")),
      coiffure: String(f.get("coiffure")),
      date: String(f.get("date")),
      moment: String(f.get("moment")),
      note: String(f.get("note") ?? ""),
    }));
    setLien(url);
    window.open(url, "_blank", "noopener");
  }

  if (lien) {
    return (
      <div role="status" className="rounded-[1.5rem] bg-fond-carte p-6 text-center ombre-douce md:p-10">
        <CheckCircle2 className="mx-auto size-12 text-accent" aria-hidden />
        <p className="mt-4 font-titre text-3xl">Votre message est prêt dans WhatsApp</p>
        <p className="mx-auto mt-2 max-w-md text-encre-douce">Appuyez sur « Envoyer » dans WhatsApp, puis ajoutez la photo de votre modèle. Je vous réponds au plus vite.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={lien} nouvelOnglet><WhatsAppIcon className="size-4" /> Rouvrir WhatsApp</Button>
          <Button type="button" variante="contour" onClick={() => setLien(null)}>Nouvelle demande</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={envoyer} noValidate className="grid gap-5 rounded-[1.5rem] bg-fond-carte p-6 ombre-douce md:grid-cols-2 md:p-8">
      <label className={label}>
        Votre prénom
        <input name="prenom" maxLength={60} autoComplete="given-name" className={champ} {...aria("prenom")} />
        <ErreurChamp id={idErreur("prenom")} message={erreurs.prenom} />
      </label>
      <label className={label}>
        Coiffure souhaitée
        <select name="coiffure" defaultValue={AUTRE} className={champ}>
          {[...coiffures, AUTRE].map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label className={label}>
        Date
        <input type="date" name="date" min={jour || undefined} defaultValue={jour} className={champ} {...aria("date")} />
        <ErreurChamp id={idErreur("date")} message={erreurs.date} />
      </label>
      <label className={label}>
        Moment de la journée
        <select name="moment" className={champ}>
          {MOMENTS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>
      <label className={`${label} md:col-span-2`}>
        Précision <span className="font-normal text-encre-douce">(facultatif)</span>
        <input name="note" maxLength={200} placeholder="Longueur, couleur des mèches…" className={champ} />
      </label>
      <div className="md:col-span-2">
        <Button type="submit" taille="lg" className="w-full md:w-auto"><WhatsAppIcon className="size-5" /> Envoyer ma demande sur WhatsApp</Button>
        <p className="mt-3 text-sm text-encre-douce">Le rendez-vous est confirmé par message. Rien n&apos;est enregistré sur ce site.</p>
      </div>
    </form>
  );
}
