import { describe, expect, it } from "vitest";
import { lignesHoraires, momentAFes, statutOuverture } from "./horaires";

const semaine = { 0: null, 1: { ouverture: "09:00", fermeture: "20:00" }, 2: { ouverture: "09:00", fermeture: "20:00" }, 3: null, 4: null, 5: null, 6: { ouverture: "10:00", fermeture: "18:30" } };
// Dates de juin 2026 : Fès est alors à UTC+1 (le décalage change selon les années et le ramadan :
// le code lit le fuseau officiel Africa/Casablanca, il ne suppose jamais un décalage fixe).
const aFes = (iso: string) => new Date(`${iso}+01:00`);

describe("horaires", () => {
  it("lit le jour et l'heure à Fès, quel que soit le fuseau", () => {
    expect(momentAFes(aFes("2026-06-01T09:15:00"))).toEqual({ jour: 1, minutes: 555 }); // lundi
  });
  it("ouvert pendant la plage", () => {
    expect(statutOuverture(aFes("2026-06-01T12:00:00"), semaine)).toEqual({ ouvert: true, texte: "Ouvert · ferme à 20h" });
  });
  it("fermé le matin : ouvre aujourd'hui", () => {
    expect(statutOuverture(aFes("2026-06-01T07:00:00"), semaine).texte).toBe("Fermé · ouvre 9h");
  });
  it("fermé le soir : ouvre demain", () => {
    expect(statutOuverture(aFes("2026-06-01T21:00:00"), semaine).texte).toBe("Fermé · ouvre demain 9h");
  });
  it("saute les jours fermés", () => {
    expect(statutOuverture(aFes("2026-06-02T21:00:00"), semaine).texte).toBe("Fermé · ouvre samedi 10h");
  });
  it("tableau du lundi au dimanche, demi-heures", () => {
    const l = lignesHoraires(semaine);
    expect(l[0]).toEqual({ jour: "Lundi", texte: "9h – 20h" });
    expect(l[5]).toEqual({ jour: "Samedi", texte: "10h – 18h30" });
    expect(l[6]).toEqual({ jour: "Dimanche", texte: "Fermé" });
  });
});
