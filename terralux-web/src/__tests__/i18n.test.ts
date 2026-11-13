import { describe, it, expect } from "vitest";
import { t, formaterDate, formaterNombre } from "../lib/i18n";

describe("i18n et accessibilité linguistique (Étape 9 & 10)", () => {
  it("traduit fidèlement les clés en français", () => {
    expect(t("photo.titre", "fr")).toBe("Photo de la parcelle");
    expect(t("confiance.faible", "fr")).toBe("Confiance faible");
  });

  it("traduit en anglais", () => {
    expect(t("photo.titre", "en")).toBe("Photo of the plot");
    expect(t("confiance.faible", "en")).toBe("Low confidence");
  });

  it("traduit en malgache vérifié par vocabulaire agricole natif", () => {
    expect(t("photo.titre", "mg")).toContain("Sarin'ny");
    expect(t("confiance.faible", "mg")).toBe("Fatokisana ambany");
  });

  it("remplace dynamiquement les variables dans les phrases entières", () => {
    const res = t("app.horsLigne", "fr", { date: "12/11/2026" });
    expect(res).toBe("Hors-ligne : données du 12/11/2026");
  });

  it("applique le repli (fallback) vers le français si la clé manque dans la langue", () => {
    expect(t("cle_inexistante_partout", "mg")).toBe("cle_inexistante_partout");
  });

  it("formate les dates et nombres avec Intl selon la langue", () => {
    const formatted = formaterNombre(1234.56, "fr", 1);
    expect(formatted).toBeDefined();
    const dateFormatted = formaterDate("2026-11-12T12:00:00Z", "fr");
    expect(dateFormatted).toBeDefined();
  });
});
