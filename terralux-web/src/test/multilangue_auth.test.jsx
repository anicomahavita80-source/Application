import { describe, it, expect, beforeEach } from "vitest";
import { t, LANGUES, getLangDirection, getLangueInfo } from "../lib/i18n";

describe("Support multi-langue (au moins 10 langues) et RTL", () => {
  it("Vérifie qu'au moins 10 langues complètes sont configurées", () => {
    expect(LANGUES.length).toBeGreaterThanOrEqual(10);
    const codes = LANGUES.map((l) => l.code);
    expect(codes).toContain("fr");
    expect(codes).toContain("en");
    expect(codes).toContain("mg");
    expect(codes).toContain("es");
    expect(codes).toContain("de");
    expect(codes).toContain("it");
    expect(codes).toContain("pt");
    expect(codes).toContain("ar");
    expect(codes).toContain("zh");
    expect(codes).toContain("ru");
    expect(codes).toContain("ja");
  });

  it("Traduit les clés fondamentales dans plusieurs langues", () => {
    // Français
    expect(t("app.titre", "fr")).toBe("TerraLux AI");
    expect(t("app.recherche", "fr")).toMatch(/rechercher/i);

    // English
    expect(t("app.recherche", "en")).toBe("Search a place or drop a pin");

    // Español
    expect(t("app.recherche", "es")).toMatch(/buscar/i);

    // Deutsch
    expect(t("app.recherche", "de")).toMatch(/suchen/i);

    // Italiano
    expect(t("app.recherche", "it")).toMatch(/cerca/i);

    // Português
    expect(t("app.recherche", "pt")).toMatch(/pesquisar/i);

    // Arabe
    expect(t("app.recherche", "ar")).toMatch(/ابحث/);

    // Chinois
    expect(t("app.recherche", "zh")).toMatch(/搜索/);

    // Russe
    expect(t("app.recherche", "ru")).toMatch(/найти/i);

    // Japonais
    expect(t("app.recherche", "ja")).toMatch(/検索/);
  });

  it("Gère correctement la direction RTL pour l'arabe et LTR pour les autres", () => {
    expect(getLangDirection("ar")).toBe("rtl");
    expect(getLangDirection("fr")).toBe("ltr");
    expect(getLangDirection("en")).toBe("ltr");
    expect(getLangDirection("zh")).toBe("ltr");
  });

  it("Récupère les métadonnées de langue et les drapeaux", () => {
    const infoAr = getLangueInfo("ar");
    expect(infoAr.flag).toBe("🇸🇦");
    expect(infoAr.native).toBe("العربية");

    const infoFr = getLangueInfo("fr");
    expect(infoFr.flag).toBe("🇫🇷");
  });
});
