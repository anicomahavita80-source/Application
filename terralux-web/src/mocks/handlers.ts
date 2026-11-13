import { http, HttpResponse, delay } from "msw";
import {
  MOCK_MADAGASCAR,
  MOCK_EUROPE,
  MOCK_PLANTES_DETAILS,
  MOCK_HISTORIQUE,
  MOCK_PREVISIONS,
  MOCK_ALERTES,
  MOCK_ENVIRONNEMENT,
  MOCK_CARTE_ETAT,
} from "./data";
import type { RecommandationRequest, ReponseRecommandations } from "../api/types";

// Configuration d'état de simulation pour tester tous les cas d'usage exigés par le guide
export type ModeSimulation = "normal" | "degrade" | "vide" | "erreur" | "lent";

let modeActuel: ModeSimulation = "normal";

export function getModeSimulation(): ModeSimulation {
  return modeActuel;
}

export function setModeSimulation(mode: ModeSimulation): void {
  modeActuel = mode;
  try {
    sessionStorage.setItem("terralux_mock_mode", mode);
  } catch {
    // Ignore
  }
}

// Restauration du mode au rechargement
try {
  const saved = sessionStorage.getItem("terralux_mock_mode") as ModeSimulation;
  if (saved) modeActuel = saved;
} catch {
  // Ignore
}

export const handlers = [
  // 1. Recommandations de cultures pour une parcelle
  http.post("*/v1/parcel/recommendations", async ({ request }) => {
    if (modeActuel === "lent") {
      await delay(3500);
    } else {
      await delay(400);
    }

    if (modeActuel === "erreur") {
      return HttpResponse.json({ error: "Erreur interne du serveur agro-climatique" }, { status: 500 });
    }

    const body = (await request.json()) as RecommandationRequest;

    if (modeActuel === "vide") {
      const repVide: ReponseRecommandations = {
        degrade: false,
        sansPhoto: !body.avecPhoto,
        recommandations: [],
      };
      return HttpResponse.json(repVide);
    }

    // Sélection du jeu de démo en fonction des coordonnées (Europe ou Madagascar / reste du monde)
    const baseRep = body.lat > 35 ? { ...MOCK_EUROPE } : { ...MOCK_MADAGASCAR };

    if (modeActuel === "degrade") {
      baseRep.degrade = true;
      // En mode dégradé, certaines sources n'ont pas répondu
      baseRep.recommandations = baseRep.recommandations.slice(0, 2).map((r) => ({
        ...r,
        confiance: Math.min(r.confiance, 0.45),
        sources_utilisees: ["Historique météo seul (satellite indisponible)"],
      }));
    }

    baseRep.sansPhoto = !body.avecPhoto;

    return HttpResponse.json(baseRep);
  }),

  // 2. Fiche plante détaillée
  http.get("*/v1/plants/:id", async ({ params }) => {
    await delay(200);
    const id = params.id as string;
    const plante = MOCK_PLANTES_DETAILS[id];
    if (!plante) {
      // Fiche générique si non trouvée
      return HttpResponse.json({
        id,
        nom: id,
        nomScientifique: "Espece agricole",
        statut_validation: "non_valide",
        pourquoiPlanter: "Plante identifiée par l'analyse territoriale.",
        ceQuelleApprecie: ["Conditions de plein champ"],
        sesSensibilites: ["Stress hydrique"],
      });
    }
    return HttpResponse.json(plante);
  }),

  // 3. Historique climatique
  http.get("*/v1/location/history", async () => {
    await delay(250);
    return HttpResponse.json(MOCK_HISTORIQUE);
  }),

  // 4. Prévision saisonnière avec incertitude
  http.get("*/v1/location/forecast", async () => {
    await delay(300);
    return HttpResponse.json(MOCK_PREVISIONS);
  }),

  // 5. Alertes agricoles
  http.get("*/v1/alerts", async () => {
    await delay(150);
    return HttpResponse.json(MOCK_ALERTES);
  }),

  // 6. Indicateurs environnementaux
  http.get("*/v1/environmental/indicators", async () => {
    await delay(200);
    return HttpResponse.json(MOCK_ENVIRONNEMENT);
  }),

  // 7. Carte des risques État
  http.get("*/v1/state/risk-map", async () => {
    await delay(250);
    return HttpResponse.json(MOCK_CARTE_ETAT);
  }),
];
