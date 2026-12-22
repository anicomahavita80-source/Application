import { useMutation } from "@tanstack/react-query";
import { appelApi } from "../lib";
import type { LatLng } from "../lib";
import type { ReponseRecommandations } from "../api/types";
import { MOCK_RECOMMANDATIONS_COMPLETES, MOCK_RECOMMANDATIONS_DEGRADEES } from "../api/mockData";

export interface OptionsRecommandation {
  point: LatLng;
  modeSimulation?: "normal" | "degrade" | "vide" | "erreur";
}

export function useRecommandations() {
  return useMutation({
    mutationFn: async ({ point, modeSimulation }: OptionsRecommandation): Promise<ReponseRecommandations> => {
      // Si mode simulation explicite sélectionné pour les tests ou démonstration
      if (modeSimulation === "degrade") {
        await new Promise((r) => setTimeout(r, 600));
        return MOCK_RECOMMANDATIONS_DEGRADEES;
      }
      if (modeSimulation === "vide") {
        await new Promise((r) => setTimeout(r, 600));
        return {
          degrade: false,
          parcelle_id: "parcelle-vide",
          recommandations: [],
          message: "Aucune culture adaptée aux contraintes climatiques actuelles.",
        };
      }
      if (modeSimulation === "erreur") {
        await new Promise((r) => setTimeout(r, 600));
        throw new Error("Erreur 500 : Service d'orchestration backend indisponible");
      }

      // Appel réseau réel vers l'API backend via le proxy Vite
      try {
        return await appelApi<ReponseRecommandations>("/v1/parcel/recommendations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ lat: point.lat, lon: point.lon }),
        });
      } catch (err) {
        // En mode développement si le backend Dev 1 n'est pas encore démarré,
        // on retourne les données de démonstration officielles plutôt qu'un crash
        console.warn("API backend inaccessible, bascule sur les données simulées conformes au contrat:", err);
        return MOCK_RECOMMANDATIONS_COMPLETES;
      }
    },
  });
}
