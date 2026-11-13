import { useState, useEffect } from "react";
import type { LatLng } from "../lib/coordinates";
import type { ReponseRecommandations } from "../api/types";

export interface ParcelleEnregistree {
  id: string;
  nom: string;
  point: LatLng;
  dateEnregistrement: string;
  recommandations: ReponseRecommandations;
  photoUrl?: string;
}

const STORAGE_PARCELLES_KEY = "terralux_mes_parcelles";

export function useParcelles() {
  const [parcelles, setParcelles] = useState<ParcelleEnregistree[]>([]);

  useEffect(() => {
    try {
      const data = localStorage.getItem(STORAGE_PARCELLES_KEY);
      if (data) {
        setParcelles(JSON.parse(data));
      }
    } catch {
      // Ignorer
    }
  }, []);

  const sauvegarder = (nouvelleListe: ParcelleEnregistree[]) => {
    setParcelles(nouvelleListe);
    try {
      localStorage.setItem(STORAGE_PARCELLES_KEY, JSON.stringify(nouvelleListe));
    } catch {
      // Quota dépassé
    }
  };

  const ajouterParcelle = (
    nom: string,
    point: LatLng,
    recommandations: ReponseRecommandations,
    photoUrl?: string
  ): ParcelleEnregistree => {
    const nouvelle: ParcelleEnregistree = {
      id: "parcelle_" + Date.now(),
      nom: nom.trim() || `Parcelle ${point.lat.toFixed(3)}, ${point.lon.toFixed(3)}`,
      point,
      dateEnregistrement: new Date().toISOString(),
      recommandations,
      photoUrl,
    };
    const maj = [nouvelle, ...parcelles];
    sauvegarder(maj);
    return nouvelle;
  };

  const supprimerParcelle = (id: string) => {
    const maj = parcelles.filter((p) => p.id !== id);
    sauvegarder(maj);
  };

  const supprimerToutesDonnees = () => {
    localStorage.removeItem(STORAGE_PARCELLES_KEY);
    localStorage.removeItem("terralux_offline_outbox");
    // Supprimer tous les caches
    Object.keys(localStorage)
      .filter((k) => k.startsWith("terralux_"))
      .forEach((k) => localStorage.removeItem(k));
    setParcelles([]);
  };

  return {
    parcelles,
    ajouterParcelle,
    supprimerParcelle,
    supprimerToutesDonnees,
  };
}
