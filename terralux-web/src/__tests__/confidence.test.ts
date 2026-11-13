import { describe, it, expect } from "vitest";
import { niveauConfiance, niveauConfianceInfo } from "../lib/confidence";

describe("niveauConfiance (Étape 6 & 10)", () => {
  it("classe en confiance faible pour c < 0.4", () => {
    expect(niveauConfiance(0.1)).toBe("faible");
    expect(niveauConfiance(0.39)).toBe("faible");
  });

  it("classe en confiance moyenne pour 0.4 <= c < 0.7", () => {
    expect(niveauConfiance(0.4)).toBe("moyenne");
    expect(niveauConfiance(0.55)).toBe("moyenne");
    expect(niveauConfiance(0.69)).toBe("moyenne");
  });

  it("classe en confiance elevee pour c >= 0.7", () => {
    expect(niveauConfiance(0.7)).toBe("elevee");
    expect(niveauConfiance(0.85)).toBe("elevee");
    expect(niveauConfiance(1.0)).toBe("elevee");
  });

  it("fournit les libellés traduits et codes couleurs sans exposer de faux pourcentages", () => {
    const infoFr = niveauConfianceInfo(0.8, "fr");
    expect(infoFr.label).toBe("Confiance élevée");
    expect(infoFr.codeCouleur).toContain("emerald");

    const infoEn = niveauConfianceInfo(0.3, "en");
    expect(infoEn.label).toBe("Low confidence");
    expect(infoEn.codeCouleur).toContain("amber");

    const infoMg = niveauConfianceInfo(0.5, "mg");
    expect(infoMg.label).toBe("Fatokisana antonony");
  });
});
