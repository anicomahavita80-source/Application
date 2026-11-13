export type NiveauConfiance = "faible" | "moyenne" | "elevee";

/**
 * On affiche un NIVEAU, pas un pourcentage : la confiance n'est pas une probabilite calibree.
 * Seuils a ajuster avec le Dev 3 apres sa mesure de calibration.
 */
export function niveauConfiance(c: number): NiveauConfiance {
  if (c < 0.4) return "faible";
  if (c < 0.7) return "moyenne";
  return "elevee";
}

/** Libellés et couleurs accessibles pour l'affichage */
export function niveauConfianceInfo(c: number, langue = "fr"): { label: string; niveau: NiveauConfiance; codeCouleur: string } {
  const niveau = niveauConfiance(c);
  switch (niveau) {
    case "faible":
      return {
        label: langue === "en" ? "Low confidence" : langue === "mg" ? "Fatokisana ambany" : "Confiance faible",
        niveau,
        codeCouleur: "text-amber-700 bg-amber-50 border-amber-300"
      };
    case "moyenne":
      return {
        label: langue === "en" ? "Medium confidence" : langue === "mg" ? "Fatokisana antonony" : "Confiance moyenne",
        niveau,
        codeCouleur: "text-blue-700 bg-blue-50 border-blue-300"
      };
    case "elevee":
      return {
        label: langue === "en" ? "High confidence" : langue === "mg" ? "Fatokisana ambony" : "Confiance élevée",
        niveau,
        codeCouleur: "text-emerald-700 bg-emerald-50 border-emerald-300"
      };
  }
}
