import { describe, it, expect } from "vitest";
import { avecCache, type Stockage } from "../lib/cache";

// Faux stockage en mémoire pour les tests
function creerStockageMemoire(): Stockage {
  const map = new Map<string, string>();
  return {
    async get(cle: string) {
      return map.get(cle) ?? null;
    },
    async set(cle: string, valeur: string) {
      map.set(cle, valeur);
    },
  };
}

describe("avecCache (Étape 8 & 10)", () => {
  it("enregistre les données en cache et renvoie horsLigne = false en cas de succès réseau", async () => {
    const stock = creerStockageMemoire();
    const mockData = { test: 123 };

    const resultat = await avecCache("cle_test", async () => mockData, stock);

    expect(resultat.donnees).toEqual(mockData);
    expect(resultat.horsLigne).toBe(false);
    expect(resultat.date).toBeNull();

    // Vérifier que c'est bien écrit dans le stockage
    const enStock = await stock.get("cle_test");
    expect(enStock).not.toBeNull();
  });

  it("renvoie la réponse du cache avec horsLigne = true si le réseau échoue", async () => {
    const stock = creerStockageMemoire();
    const mockAncien = { test: "precedent" };
    await stock.set(
      "cle_fail",
      JSON.stringify({ donnees: mockAncien, date: "2026-11-12T10:00:00Z" })
    );

    const resultat = await avecCache(
      "cle_fail",
      async () => {
        throw new Error("Panne réseau 503");
      },
      stock
    );

    expect(resultat.donnees).toEqual(mockAncien);
    expect(resultat.horsLigne).toBe(true);
    expect(resultat.date).toBe("2026-11-12T10:00:00Z");
  });

  it("remonte l'erreur si le réseau échoue et que rien n'est présent dans le cache", async () => {
    const stock = creerStockageMemoire();

    await expect(
      avecCache(
        "cle_vide",
        async () => {
          throw new Error("Pas de réseau");
        },
        stock
      )
    ).rejects.toThrow("Pas de réseau");
  });
});
