import { appelApi } from "../lib/network";
import type { LatLng } from "../lib/coordinates";
import type {
  ReponseRecommandations,
  PlanteDetail,
  HistoriqueClimatique,
  PrevisionSaisonniere,
  AlerteAgricole,
  IndicateursEnvironnement,
  CarteRisquesEtat,
} from "./types";
import {
  MOCK_MADAGASCAR,
  MOCK_EUROPE,
  MOCK_PLANTES_DETAILS,
  MOCK_HISTORIQUE,
  MOCK_PREVISIONS,
  MOCK_ALERTES,
  MOCK_ENVIRONNEMENT,
  MOCK_CARTE_ETAT,
} from "../mocks/data";
import { getModeSimulation } from "../mocks/handlers";

// Helper client direct pour garantir l'autonomie frontend même hors connexion serveur
export async function fetchRecommandations(
  point: LatLng,
  avecPhoto = false
): Promise<ReponseRecommandations> {
  const mode = getModeSimulation();

  try {
    return await appelApi<ReponseRecommandations>("/v1/parcel/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat: point.lat, lon: point.lon, avecPhoto }),
    });
  } catch (error) {
    // Si MSW ou backend indisponible mais en mode simulation local
    if (mode === "erreur") {
      throw error;
    }
    // Secours local sur données préchargées (Madagascar ou Europe selon le jalon C7)
    const base = point.lat > 35 ? { ...MOCK_EUROPE } : { ...MOCK_MADAGASCAR };
    if (mode === "degrade") {
      return {
        ...base,
        degrade: true,
        sansPhoto: !avecPhoto,
        recommandations: base.recommandations.slice(0, 2).map((r) => ({
          ...r,
          confiance: 0.38,
          sources_utilisees: ["Météo seule (satellite indisponible)"],
        })),
      };
    }
    if (mode === "vide") {
      return { degrade: false, sansPhoto: !avecPhoto, recommandations: [] };
    }
    return { ...base, sansPhoto: !avecPhoto };
  }
}

export async function fetchPlanteDetail(id: string): Promise<PlanteDetail> {
  try {
    return await appelApi<PlanteDetail>(`/v1/plants/${id}`);
  } catch {
    return (
      MOCK_PLANTES_DETAILS[id] || {
        id,
        nom: id,
        nomScientifique: "Espèce agricole",
        statut_validation: "non_valide",
        pourquoiPlanter: "Plante suggérée d'après les caractéristiques de zone.",
        ceQuelleApprecie: ["Ensoleillement régulier"],
        sesSensibilites: ["Gel tardif"],
      }
    );
  }
}

export async function fetchHistorique(lat: number, lon: number): Promise<HistoriqueClimatique> {
  try {
    return await appelApi<HistoriqueClimatique>(`/v1/location/history?lat=${lat}&lon=${lon}`);
  } catch {
    return MOCK_HISTORIQUE;
  }
}

export async function fetchPrevisions(lat: number, lon: number): Promise<PrevisionSaisonniere> {
  try {
    return await appelApi<PrevisionSaisonniere>(`/v1/location/forecast?lat=${lat}&lon=${lon}`);
  } catch {
    return MOCK_PREVISIONS;
  }
}

export async function fetchAlertes(): Promise<AlerteAgricole[]> {
  try {
    return await appelApi<AlerteAgricole[]>("/v1/alerts");
  } catch {
    return MOCK_ALERTES;
  }
}

export async function fetchIndicateursEnvironnement(): Promise<IndicateursEnvironnement> {
  try {
    return await appelApi<IndicateursEnvironnement>("/v1/environmental/indicators");
  } catch {
    return MOCK_ENVIRONNEMENT;
  }
}

export async function fetchCarteRisques(): Promise<CarteRisquesEtat> {
  try {
    return await appelApi<CarteRisquesEtat>("/v1/state/risk-map");
  } catch {
    return MOCK_CARTE_ETAT;
  }
}
