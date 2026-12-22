export type Role = "agriculteur" | "environnement" | "etat";

const vuesParRole: Record<Role, string[]> = {
  agriculteur: ["parcelles", "recommandations", "alertes", "parcours"],
  environnement: ["indicateurs", "foyers", "surveillance"],
  etat: ["indicateurs", "foyers", "rapports", "resilience"],
};

/** 
 * Sert UNIQUEMENT à l'affichage : la sécurité est appliquée par le backend.
 */
export function peutVoir(role: Role, vue: string): boolean {
  return vuesParRole[role]?.includes(vue) ?? false;
}
