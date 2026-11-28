import { describe, expect, it } from "vitest";
import { lienWhatsApp } from "./whatsapp";
import { messageRendezVous } from "./reservation";

describe("whatsapp", () => {
  it("nettoie le numéro et encode le message", () => {
    expect(lienWhatsApp("+212 6 12-34", "Bonjour & merci")).toBe("https://wa.me/21261234?text=Bonjour%20%26%20merci");
  });
  it("message de rendez-vous complet, rappel de la photo", () => {
    const m = messageRendezVous({ prenom: " Aïcha ", coiffure: "Knotless braids", date: "2026-12-05", moment: "Matin (9h – 12h)", note: "" });
    expect(m).toContain("Coiffure : Knotless braids");
    expect(m).toContain("Date : samedi 5 décembre");
    expect(m).toContain("Prénom : Aïcha");
    expect(m).not.toContain("Précision");
    expect(m).toContain("photo de mon modèle");
  });
});
