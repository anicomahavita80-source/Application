import { useQuery } from "@tanstack/react-query";
import { fetchAlertes } from "../api/client";
import type { AlerteAgricole } from "../api/types";

export function useAlertes() {
  return useQuery<AlerteAgricole[]>({
    queryKey: ["alertesAgricoles"],
    queryFn: fetchAlertes,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}
