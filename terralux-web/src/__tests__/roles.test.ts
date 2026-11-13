import { describe, it, expect } from "vitest";
import { peutVoir } from "../lib/roles";

describe("peutVoir et contrôle des rôles (Étape 7)", () => {
  it("autorise l'agriculteur sur parcelles, recommandations et alertes", () => {
    expect(peutVoir("agriculteur", "parcelles")).toBe(true);
    expect(peutVoir("agriculteur", "recommandations")).toBe(true);
    expect(peutVoir("agriculteur", "alertes")).toBe(true);
  });

  it("interdit à l'agriculteur les vues environnement et État", () => {
    expect(peutVoir("agriculteur", "indicateurs")).toBe(false);
    expect(peutVoir("agriculteur", "foyers")).toBe(false);
    expect(peutVoir("agriculteur", "rapports")).toBe(false);
  });

  it("autorise l'acteur environnement sur indicateurs et foyers", () => {
    expect(peutVoir("environnement", "indicateurs")).toBe(true);
    expect(peutVoir("environnement", "foyers")).toBe(true);
    expect(peutVoir("environnement", "rapports")).toBe(false);
  });

  it("autorise le décideur État sur indicateurs, foyers et rapports", () => {
    expect(peutVoir("etat", "indicateurs")).toBe(true);
    expect(peutVoir("etat", "foyers")).toBe(true);
    expect(peutVoir("etat", "rapports")).toBe(true);
  });
});
