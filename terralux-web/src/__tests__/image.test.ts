import { describe, it, expect } from "vitest";
import { nouvelleTaille } from "../photo/compresser";

describe("nouvelleTaille (Étape 5 & 8)", () => {
  it("réduit une photo au format paysage en respectant le ratio", () => {
    const { largeur, hauteur } = nouvelleTaille(4000, 3000, 1600);
    expect(largeur).toBe(1600);
    expect(hauteur).toBe(1200);
  });

  it("réduit une photo au format portrait en respectant le ratio", () => {
    const { largeur, hauteur } = nouvelleTaille(2400, 3200, 1600);
    expect(hauteur).toBe(1600);
    expect(largeur).toBe(1200);
  });

  it("ne modifie pas les dimensions d'une image déjà inférieure à maxCote", () => {
    const { largeur, hauteur } = nouvelleTaille(800, 600, 1600);
    expect(largeur).toBe(800);
    expect(hauteur).toBe(600);
  });

  it("gère une image carrée", () => {
    const { largeur, hauteur } = nouvelleTaille(2000, 2000, 1600);
    expect(largeur).toBe(1600);
    expect(hauteur).toBe(1600);
  });
});
