"use client";

import { useState } from "react";

export type Regles = Record<string, (valeur: string) => string | null>;

// Validation des formulaires en français (au lieu des bulles du navigateur, parfois en anglais).
// `verifier` renvoie true si tout est bon ; sinon il affiche les messages et place le curseur sur le 1er champ en erreur.
/** `prefixe` rend les identifiants uniques quand plusieurs formulaires sont sur la page. */
export function useErreurs(prefixe: string) {
  const [erreurs, setErreurs] = useState<Record<string, string>>({});

  function verifier(form: HTMLFormElement, regles: Regles) {
    const donnees = new FormData(form);
    const trouvees: Record<string, string> = {};
    for (const [nom, regle] of Object.entries(regles)) {
      const message = regle(String(donnees.get(nom) ?? "").trim());
      if (message) trouvees[nom] = message;
    }
    setErreurs(trouvees);
    const premier = Object.keys(trouvees)[0];
    if (premier) (form.elements.namedItem(premier) as HTMLElement | null)?.focus();
    return !premier;
  }

  const effacer = (nom: string) =>
    setErreurs((e) => {
      if (!e[nom]) return e;
      const { [nom]: _, ...reste } = e; // eslint-disable-line @typescript-eslint/no-unused-vars
      return reste;
    });

  const idErreur = (nom: string) => `${prefixe}-${nom}-erreur`;

  /** Attributs à poser sur le champ : état invalide + lien vers le message */
  const aria = (nom: string) => ({
    "aria-invalid": Boolean(erreurs[nom]),
    "aria-describedby": erreurs[nom] ? idErreur(nom) : undefined,
    onInput: () => effacer(nom),
  });

  return { erreurs, verifier, aria, idErreur };
}
