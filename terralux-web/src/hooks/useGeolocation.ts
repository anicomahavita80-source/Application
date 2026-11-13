import { useState } from "react";
import { obtenirPosition, type ResultatPosition } from "../lib/position";
import type { LatLng } from "../lib/coordinates";

export interface GeoState {
  chargement: boolean;
  point: LatLng | null;
  precisionM: number | null;
  erreur: "refuse" | "indisponible" | "delai" | null;
  avertissementPrecision: boolean;
}

export function useGeolocation() {
  const [etat, setEtat] = useState<GeoState>({
    chargement: false,
    point: null,
    precisionM: null,
    erreur: null,
    avertissementPrecision: false,
  });

  const demanderPosition = async (): Promise<ResultatPosition> => {
    setEtat((prev) => ({ ...prev, chargement: true, erreur: null }));

    const res = await obtenirPosition();

    if (res.ok) {
      const avertissement = res.precisionM > 1000;
      setEtat({
        chargement: false,
        point: res.position,
        precisionM: res.precisionM,
        erreur: null,
        avertissementPrecision: avertissement,
      });
    } else {
      setEtat({
        chargement: false,
        point: null,
        precisionM: null,
        erreur: res.raison,
        avertissementPrecision: false,
      });
    }

    return res;
  };

  const reinitialiserErreur = () => {
    setEtat((prev) => ({ ...prev, erreur: null }));
  };

  return {
    ...etat,
    demanderPosition,
    reinitialiserErreur,
  };
}
