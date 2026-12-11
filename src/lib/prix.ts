/** 300 -> "dès 300 DH" ; null -> "Sur devis" */
export const formatPrixDes = (prix: number | null) => (prix === null ? "Sur devis" : `dès ${prix} DH`);

/** 30 -> "30 DH" ; null -> "Prix sur demande" */
export const formatPrix = (prix: number | null) => (prix === null ? "Prix sur demande" : `${prix} DH`);
