/**
 * Types TypeScript générés d'après le schéma OpenAPI de TerraLux AI.
 * Permet au compilateur de détecter toute modification du contrat côté backend.
 */

export interface RecommandationRequest {
  lat: number;
  lon: number;
  avecPhoto?: boolean;
  polygone?: [number, number][];
}

export interface MaladiePotentielle {
  nom: string;
  risque: "faible" | "moyen" | "eleve";
  avertissement: string;
  recommandation: string;
}

export interface Reco {
  plante_id: string;
  nom: string;
  nomScientifique?: string;
  nomMalgache?: string;
  pourquoi: string;
  confiance: number;
  sources_utilisees: string[];
  statut_validation: "valide" | "non_valide";
  categorie?: string;
  cycleJours?: number;
  besoinEauMm?: string;
  maladiesPotentielles?: MaladiePotentielle[];
}

export interface ReponseRecommandations {
  degrade: boolean;
  sansPhoto?: boolean;
  recommandations: Reco[];
  solInfo?: {
    ph: number;
    carboneOrganique: string;
    texture: string;
    azote: string;
  };
}

export interface PlanteDetail {
  id: string;
  nom: string;
  nomScientifique: string;
  nomMalgache?: string;
  famille?: string;
  statut_validation: "valide" | "non_valide";
  pourquoiPlanter: string;
  ceQuelleApprecie: string[];
  sesSensibilites: string[];
  climatOptimal?: string;
  rendementMoyen?: string;
  expertValidateur?: string;
  dateValidation?: string;
}

export interface PointHistorique {
  date: string;
  pluieMm: number;
  temperature: number;
  ndvi: number;
}

export interface EvenementPasse {
  type: string;
  date: string;
  description: string;
  source: string;
}

export interface HistoriqueClimatique {
  points: PointHistorique[];
  evenements: EvenementPasse[];
}

export interface PointPrevision {
  mois: string;
  pluieMin: number;
  pluieMediane: number;
  pluieMax: number;
  tempMin: number;
  tempMediane: number;
  tempMax: number;
}

export interface PrevisionSaisonniere {
  description: string;
  series: PointPrevision[];
}

export interface AlerteAgricole {
  id: string;
  type: "semis" | "secheresse" | "cyclone" | "maladie";
  titre: string;
  description: string;
  date: string;
  source: string;
  severite: "info" | "vigilance" | "alerte";
  conseilAction?: string;
}

export interface IndicateursEnvironnement {
  carboneStockeTotal: string;
  reservesHydriquesPct: number;
  vegetationSainePct: number;
  zones: {
    region: string;
    phMoyen: number;
    carboneTonnesHa: number;
    humiditeSolPct: number;
    stressNdvi: string;
    foyersActifs: number;
  }[];
}

export interface RegionRisque {
  code: string;
  nom: string;
  niveauRisque: "faible" | "modere" | "eleve" | "critique";
  indiceResilience: number;
  populationAgricole: number;
  prioriteIntervention: string;
  coordonnees: [number, number];
}

export interface CarteRisquesEtat {
  dateMiseAJour: string;
  regions: RegionRisque[];
}
