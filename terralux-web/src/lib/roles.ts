export type Role = "agriculteur" | "environnement" | "etat";

export const vuesParRole: Record<Role, string[]> = {
  agriculteur: ["parcelles", "recommandations", "alertes"],
  environnement: ["indicateurs", "foyers"],
  etat: ["indicateurs", "foyers", "rapports"],
};

/** Sert UNIQUEMENT a l'affichage : la securite est appliquee par le backend. */
export function peutVoir(role: Role, vue: string): boolean {
  return (vuesParRole[role] || []).includes(vue);
}

export const ROLES_CONFIG: { id: Role; labelFr: string; labelEn: string; labelMg: string }[] = [
  { id: "agriculteur", labelFr: "Agriculteur", labelEn: "Farmer", labelMg: "Tantsaha" },
  { id: "environnement", labelFr: "Environnement", labelEn: "Environment", labelMg: "Tontolo iainana" },
  { id: "etat", labelFr: "Décideur État", labelEn: "State Official", labelMg: "Mpanapa-kevitra Fanjakana" }
];
