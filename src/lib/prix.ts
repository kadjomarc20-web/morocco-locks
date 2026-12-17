/** 1500 -> "1 500" (espace insécable : la police n’affiche pas l’espace fine) */
const nombre = (prix: number) => new Intl.NumberFormat("fr-FR").format(prix).replace(/\s/g, "\u00a0");

/** 300 -> "dès 300 DH" ; null -> "Sur devis" */
export const formatPrixDes = (prix: number | null) => (prix === null ? "Sur devis" : `dès ${nombre(prix)} DH`);

/** 30 -> "30 DH" ; null -> "Prix sur demande" */
export const formatPrix = (prix: number | null) => (prix === null ? "Prix sur demande" : `${nombre(prix)} DH`);
