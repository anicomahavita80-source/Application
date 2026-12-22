/**
 * Types TypeScript générés d'après le schéma OpenAPI de l'API TerraLux AI
 * Utilisés pour garantir la cohérence stricte avec le backend.
 */

export interface LatLng {
  lat: number;
  lon: number;
}

export interface GeoJSONPoint {
  type: "Point";
  coordinates: [number, number]; // [lon, lat]
}

export interface GeoJSONPolygon {
  type: "Polygon";
  coordinates: [number, number][][];
}

export type NiveauConfiance = "faible" | "moyenne" | "elevee";

export interface Reco {
  plante_id: string;
  nom_commun?: string;
  pourquoi: string;
  confiance: number; // 0.0 - 1.0 (calibré par le Dev 3)
  sources_utilisees: ("satellite" | "photo" | "historique" | string)[];
  statut_validation: "valide" | "non_valide";
  rendement_estime?: string;
  besoin_eau?: string;
  type_sol_ideal?: string;
  cycle_croissance_jours?: number;
  avertissements?: string[];
}

export interface ReponseRecommandations {
  degrade: boolean;
  recommandations: Reco[];
  parcelle_id?: string;
  timestamp?: string;
  message?: string;
  sources_statut?: {
    satellite: "disponible" | "indisponible";
    photo: "disponible" | "indisponible" | "absente";
    historique: "disponible" | "indisponible";
  };
}

export interface PlanteDetail {
  id: string;
  nom_commun: string;
  nom_scientifique: string;
  pourquoi: string;
  ce_qu_elle_apprecie: string[];
  sensibilites: string[];
  statut_validation: "valide" | "non_valide";
  expert_validateur?: string;
  cycle_vegetatif_jours: number;
  calendrier_semis: string;
  besoins_eau_mm: number;
  ph_sol_optimal: string;
  risques_maladies_frequentes: string[];
}

export interface PrevisionClimat {
  periode: string;
  pluviometrie_historique_mm: number;
  pluviometrie_prevue_min: number;
  pluviometrie_prevue_moy: number;
  pluviometrie_prevue_max: number;
  temperature_moyenne_c: number;
  temperature_min_c: number;
  temperature_max_c: number;
  indice_secheresse_spi: number;
  confiance: number;
}

export interface AlerteAgricole {
  id: string;
  titre: string;
  type: "semis" | "secheresse" | "cyclone" | "maladie";
  severite: "info" | "attention" | "critique";
  message: string;
  date: string;
  source: string;
  parcelle_id?: string;
}

export interface Parcelle {
  id: string;
  nom: string;
  latitude: number;
  longitude: number;
  superficieHa?: number;
  cultures_actuelles?: string[];
  date_creation: string;
  derniere_analyse?: string;
  derniere_recommandation?: string;
}

export type Role = "agriculteur" | "environnement" | "etat";

export interface IndicateurRegion {
  region: string;
  pays: string;
  sols_degres_erosion: "faible" | "modéré" | "sévère";
  reserve_eau_pourcent: number;
  indice_vegetation_ndvi: number;
  carbone_stocke_t_ha: number;
  niveau_risque_global: "faible" | "modere" | "eleve" | "critique";
  priorites_action: string[];
}

export interface FoyerMaladie {
  id: string;
  maladie: string;
  cultures_hotes: string[];
  region: string;
  nb_cas_agreges: number;
  niveau_risque: "faible" | "moyen" | "eleve";
  date_signalement: string;
}
