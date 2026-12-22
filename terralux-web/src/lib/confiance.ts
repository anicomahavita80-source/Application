export type NiveauConfiance = "faible" | "moyenne" | "elevee";

/**
 * On affiche un NIVEAU, pas un pourcentage : la confiance n'est pas une probabilité calibrée.
 * Seuils convenus avec le Dev 3 après mesure de calibration.
 */
export function niveauConfiance(c: number): NiveauConfiance {
  if (c < 0.4) return "faible";
  if (c < 0.7) return "moyenne";
  return "elevee";
}
