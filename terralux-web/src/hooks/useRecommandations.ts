import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchRecommandations } from "../api/client";
import { avecCache, stockageParDefaut } from "../lib/cache";
import type { LatLng } from "../lib/coordinates";
import type { ReponseRecommandations } from "../api/types";

export interface RecommandationMutationParams {
  point: LatLng;
  avecPhoto?: boolean;
}

export function useRecommandations() {
  const queryClient = useQueryClient();
  const [estHorsLigne, setEstHorsLigne] = useState(false);
  const [dateCache, setDateCache] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: async ({ point, avecPhoto = false }: RecommandationMutationParams) => {
      const cacheKey = `reco_${point.lat.toFixed(3)}_${point.lon.toFixed(3)}_${avecPhoto ? "photo" : "nophoto"}`;

      const resultat = await avecCache<ReponseRecommandations>(
        cacheKey,
        () => fetchRecommandations(point, avecPhoto),
        stockageParDefaut
      );

      setEstHorsLigne(resultat.horsLigne);
      setDateCache(resultat.date);
      return resultat.donnees;
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["derniereRecommandation"], data);
    },
  });

  return {
    ...mutation,
    estHorsLigne,
    dateCache,
  };
}
