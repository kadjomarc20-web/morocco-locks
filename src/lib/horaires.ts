import { horaires } from "@/content/salon";

export const FUSEAU = "Africa/Casablanca";
export const JOURS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"] as const;

type Plage = { ouverture: string; fermeture: string } | null;
type Semaine = Record<number, Plage>;

const enMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "09:00" -> "9h", "19:30" -> "19h30" */
export const formatHeure = (hhmm: string) => {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
};

/** Jour (0-6) et minutes depuis minuit, à l'heure de Fès, quel que soit le fuseau du visiteur. */
export function momentAFes(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: FUSEAU, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const val = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const jour = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(val("weekday"));
  return { jour, minutes: Number(val("hour")) * 60 + Number(val("minute")) };
}

/** Prochaine ouverture après le moment donné : « demain 9h », « lundi 9h », « 9h ». */
function prochaineOuverture(jour: number, minutes: number, semaine: Semaine) {
  for (let i = 0; i < 7; i++) {
    const j = (jour + i) % 7;
    const plage = semaine[j];
    if (!plage || (i === 0 && enMinutes(plage.ouverture) <= minutes)) continue;
    const quand = i === 0 ? "" : i === 1 ? "demain " : `${JOURS[j].toLowerCase()} `;
    return `${quand}${formatHeure(plage.ouverture)}`;
  }
  return null;
}

/** « Ouvert · ferme à 20h » ou « Fermé · ouvre demain 9h » */
export function statutOuverture(date: Date, semaine: Semaine = horaires) {
  const { jour, minutes } = momentAFes(date);
  const plage = semaine[jour];
  const ouvert = Boolean(plage && minutes >= enMinutes(plage.ouverture) && minutes < enMinutes(plage.fermeture));
  if (ouvert && plage) return { ouvert, texte: `Ouvert · ferme à ${formatHeure(plage.fermeture)}` };
  const suivante = prochaineOuverture(jour, minutes, semaine);
  return { ouvert, texte: suivante ? `Fermé · ouvre ${suivante}` : "Fermé" };
}

/** Lignes du tableau des horaires, du lundi au dimanche */
export function lignesHoraires(semaine: Semaine = horaires) {
  return [1, 2, 3, 4, 5, 6, 0].map((j) => {
    const p = semaine[j];
    return { jour: JOURS[j], texte: p ? `${formatHeure(p.ouverture)} – ${formatHeure(p.fermeture)}` : "Fermé" };
  });
}
