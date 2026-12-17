import { describe, expect, it } from "vitest";
import { formatPrix, formatPrixDes } from "./prix";

describe("prix", () => {
  it("sépare les milliers à la française", () => {
    expect(formatPrixDes(1500).replace(/\s/g, " ")).toBe("dès 1 500 DH");
    expect(formatPrix(30)).toBe("30 DH");
  });
  it("gère l'absence de prix", () => {
    expect(formatPrixDes(null)).toBe("Sur devis");
    expect(formatPrix(null)).toBe("Prix sur demande");
  });
});
