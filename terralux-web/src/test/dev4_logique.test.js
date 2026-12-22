import {
  versGeoJSONPoint,
  versGeoJSONPolygone,
  versLeaflet,
  coordonneesValides,
  niveauConfiance,
  nouvelleTaille,
  peutVoir,
  avecCache,
  t,
  ErreurApi,
  obtenirPosition,
} from "../lib";

const lux = { lat: 49.6, lon: 6.1 };
const mada = { lat: -19.865, lon: 47.033 };

describe("1. Coordonnées et projections géographiques (Étape 3)", () => {
  it("Test 1: GeoJSON utilise [lng, lat] et Leaflet utilise [lat, lng]", () => {
    expect(versGeoJSONPoint(lux).coordinates).toEqual([6.1, 49.6]);
    expect(versLeaflet(lux)).toEqual([49.6, 6.1]);
    expect(versGeoJSONPoint(mada).coordinates).toEqual([47.033, -19.865]);
    expect(versLeaflet(mada)).toEqual([-19.865, 47.033]);
  });

  it("Test 2: coordonneesValides valide les points réels", () => {
    expect(coordonneesValides(lux)).toBe(true);
    expect(coordonneesValides(mada)).toBe(true);
    expect(coordonneesValides({ lat: 0, lon: 0 })).toBe(true);
  });

  it("Test 3: coordonneesValides refuse les latitudes hors bornes (> 90 ou < -90)", () => {
    expect(coordonneesValides({ lat: 91, lon: 6.1 })).toBe(false);
    expect(coordonneesValides({ lat: -90.5, lon: 6.1 })).toBe(false);
    expect(coordonneesValides({ lat: 200, lon: 6 })).toBe(false);
  });

  it("Test 4: coordonneesValides refuse les longitudes hors bornes (> 180 ou < -180)", () => {
    expect(coordonneesValides({ lat: 45, lon: 181 })).toBe(false);
    expect(coordonneesValides({ lat: 45, lon: -180.1 })).toBe(false);
  });

  it("Test 5: coordonneesValides refuse les valeurs non finies ou nulles", () => {
    expect(coordonneesValides(null)).toBe(false);
    expect(coordonneesValides({ lat: NaN, lon: 10 })).toBe(false);
    expect(coordonneesValides({ lat: 10, lon: Infinity })).toBe(false);
  });

  it("Test 6: versGeoJSONPolygone ferme l'anneau polygonal", () => {
    const sommets = [
      { lat: 10, lon: 20 },
      { lat: 10, lon: 25 },
      { lat: 15, lon: 25 },
    ];
    const poly = versGeoJSONPolygone(sommets);
    expect(poly.type).toBe("Polygon");
    expect(poly.coordinates[0].length).toBe(4);
    expect(poly.coordinates[0][0]).toEqual([20, 10]);
    expect(poly.coordinates[0][3]).toEqual([20, 10]); // boucle refermée
  });
});

describe("2. Confiance agronomique et honnêteté de l'affichage (Étape 6)", () => {
  it("Test 7: niveauConfiance retourne 'faible' pour c < 0.4", () => {
    expect(niveauConfiance(0.0)).toBe("faible");
    expect(niveauConfiance(0.25)).toBe("faible");
    expect(niveauConfiance(0.39)).toBe("faible");
  });

  it("Test 8: niveauConfiance retourne 'moyenne' pour 0.4 <= c < 0.7", () => {
    expect(niveauConfiance(0.4)).toBe("moyenne");
    expect(niveauConfiance(0.55)).toBe("moyenne");
    expect(niveauConfiance(0.69)).toBe("moyenne");
  });

  it("Test 9: niveauConfiance retourne 'elevee' pour c >= 0.7", () => {
    expect(niveauConfiance(0.7)).toBe("elevee");
    expect(niveauConfiance(0.85)).toBe("elevee");
    expect(niveauConfiance(1.0)).toBe("elevee");
  });
});

describe("3. Calcul de redimensionnement de photo terrain (Étape 5 & 8)", () => {
  it("Test 10: nouvelleTaille réduit proportionnellement le grand côté à maxCote", () => {
    const { largeur, hauteur } = nouvelleTaille(4000, 3000, 1600);
    expect(largeur).toBe(1600);
    expect(hauteur).toBe(1200);
  });

  it("Test 11: nouvelleTaille pour une photo verticale respecte maxCote sur la hauteur", () => {
    const { largeur, hauteur } = nouvelleTaille(3000, 4000, 1600);
    expect(hauteur).toBe(1600);
    expect(largeur).toBe(1200);
  });

  it("Test 12: nouvelleTaille ne modifie pas les dimensions inférieures à maxCote", () => {
    const { largeur, hauteur } = nouvelleTaille(800, 600, 1600);
    expect(largeur).toBe(800);
    expect(hauteur).toBe(600);
  });
});

describe("4. Contrôle d'affichage par rôles (Étape 7)", () => {
  it("Test 13: rôle 'agriculteur' a accès aux parcelles, recommandations, alertes, parcours", () => {
    expect(peutVoir("agriculteur", "parcelles")).toBe(true);
    expect(peutVoir("agriculteur", "recommandations")).toBe(true);
    expect(peutVoir("agriculteur", "alertes")).toBe(true);
    expect(peutVoir("agriculteur", "rapports")).toBe(false); // Refusé
  });

  it("Test 14: rôle 'environnement' voit les indicateurs et foyers mais pas les parcelles privées", () => {
    expect(peutVoir("environnement", "indicateurs")).toBe(true);
    expect(peutVoir("environnement", "foyers")).toBe(true);
    expect(peutVoir("environnement", "parcelles")).toBe(false);
  });

  it("Test 15: rôle 'etat' accède aux rapports de synthèse territoriale", () => {
    expect(peutVoir("etat", "rapports")).toBe(true);
    expect(peutVoir("etat", "indicateurs")).toBe(true);
  });
});

describe("5. Cache hors-ligne et résilience (Étape 8)", () => {
  const creerMockStockage = () => {
    const memoire = new Map();
    return {
      get: vi.fn(async (cle) => memoire.get(cle) ?? null),
      set: vi.fn(async (cle, val) => { memoire.set(cle, val); }),
    };
  };

  it("Test 16: avecCache sauvegarde le résultat en ligne et renvoie horsLigne = false", async () => {
    const stock = creerMockStockage();
    const mockCharger = vi.fn().mockResolvedValue({ id: "plante-1" });

    const resultat = await avecCache("reco_cle", mockCharger, stock);
    expect(resultat.horsLigne).toBe(false);
    expect(resultat.donnees).toEqual({ id: "plante-1" });
    expect(resultat.date).toBeNull();
    expect(stock.set).toHaveBeenCalledTimes(1);
  });

  it("Test 17: avecCache retourne la dernière réponse enregistrée si le réseau échoue", async () => {
    const stock = creerMockStockage();
    const datePrec = "2026-11-12T10:00:00.000Z";
    await stock.set("reco_cle", JSON.stringify({ donnees: { id: "plante-cache" }, date: datePrec }));

    const mockChargerEchoue = vi.fn().mockRejectedValue(new Error("Panne réseau"));

    const resultat = await avecCache("reco_cle", mockChargerEchoue, stock);
    expect(resultat.horsLigne).toBe(true);
    expect(resultat.donnees).toEqual({ id: "plante-cache" });
    expect(resultat.date).toBe(datePrec);
  });
});

describe("6. Traduction et internationalisation fr/en/mg (Étape 9)", () => {
  it("Traduit fidèlement dans la langue demandée", () => {
    expect(t("photo.titre", "fr")).toBe("Photo de la parcelle");
    expect(t("photo.titre", "en")).toBe("Photo of the plot");
    expect(t("photo.titre", "mg")).toBe("Sarin'ny tany fambolena");
  });

  it("Repli vers le français si la clé manque dans la langue sélectionnée", () => {
    expect(t("cle_inexistante_test", "mg")).toBe("cle_inexistante_test");
    expect(t("photo.titre", "inconnue")).toBe("Photo de la parcelle");
  });
});

describe("7. Gestion des erreurs d'appel réseau et géolocalisation (Étape 2 & 4)", () => {
  it("ErreurApi conserve le statut HTTP et le message", () => {
    const err = new ErreurApi(404, "Ressource introuvable");
    expect(err.statut).toBe(404);
    expect(err.message).toBe("Ressource introuvable");
  });

  it("obtenirPosition gère le refus de permission de l'utilisateur", async () => {
    const mockGeoRefus = {
      getCurrentPosition: vi.fn((_succes, erreur) => {
        erreur({ code: 1, message: "User denied Geolocation" });
      }),
    };

    const res = await obtenirPosition(mockGeoRefus);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.raison).toBe("refuse");
    }
  });

  it("obtenirPosition gère le timeout GPS", async () => {
    const mockGeoTimeout = {
      getCurrentPosition: vi.fn((_succes, erreur) => {
        erreur({ code: 3, message: "Timeout" });
      }),
    };

    const res = await obtenirPosition(mockGeoTimeout);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.raison).toBe("delai");
    }
  });

  it("obtenirPosition résout la position avec succès", async () => {
    const mockGeoSucces = {
      getCurrentPosition: vi.fn((succes) => {
        succes({
          coords: {
            latitude: 49.6,
            longitude: 6.1,
            accuracy: 15,
          },
        });
      }),
    };

    const res = await obtenirPosition(mockGeoSucces);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.position).toEqual({ lat: 49.6, lon: 6.1 });
      expect(res.precisionM).toBe(15);
    }
  });
});
