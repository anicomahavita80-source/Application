import type {
  ReponseRecommandations,
  PlanteDetail,
  HistoriqueClimatique,
  PrevisionSaisonniere,
  AlerteAgricole,
  IndicateursEnvironnement,
  CarteRisquesEtat,
} from "../api/types";

// Cas 1 : Madagascar (Hautes Terres - Analamanga / Antananarivo)
export const MOCK_MADAGASCAR: ReponseRecommandations = {
  degrade: false,
  recommandations: [
    {
      plante_id: "riz-oryza-sativa",
      nom: "Riz pluvial (Vary gasy)",
      nomScientifique: "Oryza sativa L.",
      nomMalgache: "Vary gasy",
      pourquoi: "Adéquation optimale avec la saison des pluies actuelle et le sol ferrallitique après amendement calcique.",
      confiance: 0.85, // Elevée
      sources_utilisees: ["NASA POWER climatologie 20 ans", "SoilGrids pH 5.4", "MODIS NDVI", "Validation ICRAF"],
      statut_validation: "valide",
      categorie: "Céréale vivrière",
      cycleJours: 125,
      besoinEauMm: "650 - 900 mm",
      maladiesPotentielles: [
        {
          nom: "Pyriculariose foliaire (Magnaporthe oryzae)",
          risque: "moyen",
          avertissement: "Hypothèse préventive : humidité nocturne élevée propice au développement fongique.",
          recommandation: "Éviter les excès de fertilisation azotée et solliciter un conseiller agricole local pour un suivi sanitaire."
        }
      ]
    },
    {
      plante_id: "manioc-manihot-esculenta",
      nom: "Manioc",
      nomScientifique: "Manihot esculenta",
      nomMalgache: "Mangahazo",
      pourquoi: "Haute tolérance aux stress hydriques passagers observés lors des anomalies pluviométriques de mi-saison.",
      confiance: 0.78, // Elevée
      sources_utilisees: ["FAO EcoCrop", "NASA IMERG précipitations", "Analyse sol"],
      statut_validation: "valide",
      categorie: "Tubercule de sécurité alimentaire",
      cycleJours: 270,
      besoinEauMm: "500 - 800 mm"
    },
    {
      plante_id: "moringa-oleifera",
      nom: "Moringa / Brède mouroum",
      nomScientifique: "Moringa oleifera",
      nomMalgache: "Ananambo",
      pourquoi: "Amélioration de la fertilité du sol par paillage, croissance rapide et apport nutritionnel exceptionnel.",
      confiance: 0.62, // Moyenne
      sources_utilisees: ["ICRAF Agroforesterie", "Relevés de terrain"],
      statut_validation: "valide",
      categorie: "Arbre agroforestier & maraîcher",
      cycleJours: 60,
      besoinEauMm: "350 - 600 mm"
    },
    {
      plante_id: "haricot-niebe-vigna",
      nom: "Niébé / Haricot à œil noir",
      nomScientifique: "Vigna unguiculata",
      nomMalgache: "Lojy",
      pourquoi: "Fixation symbiotique de l'azote atmosphérique dans les sols pauvres en matière organique.",
      confiance: 0.38, // Faible (pour illustrer l'honnêteté de l'affichage)
      sources_utilisees: ["Historique parcelle déclarative"],
      statut_validation: "non_valide", // Fiche en cours de relecture expert
      categorie: "Légumineuse fixatrice",
      cycleJours: 80,
      besoinEauMm: "300 - 450 mm"
    }
  ],
  solInfo: {
    ph: 5.4,
    carboneOrganique: "1.9 % (faible à moyen)",
    texture: "Argilo-sablonneuse",
    azote: "0.12 g/kg"
  }
};

// Cas 2 : Europe (Luxembourg / Grande Région)
export const MOCK_EUROPE: ReponseRecommandations = {
  degrade: false,
  recommandations: [
    {
      plante_id: "ble-hiver-triticum",
      nom: "Blé tendre d'hiver",
      nomScientifique: "Triticum aestivum",
      pourquoi: "Sol limoneux profond et cumul thermique prévisionnel conforme aux normales régionales 1991-2020.",
      confiance: 0.88,
      sources_utilisees: ["Copernicus C3S", "NASA POWER", "Service géologique régional"],
      statut_validation: "valide",
      categorie: "Grande culture céréalière",
      cycleJours: 280,
      besoinEauMm: "550 - 700 mm"
    },
    {
      plante_id: "orge-printemps-hordeum",
      nom: "Orge de printemps",
      nomScientifique: "Hordeum vulgare",
      pourquoi: "Alternative robuste en cas d'épisode humide tardif retardant les travaux de semis.",
      confiance: 0.72,
      sources_utilisees: ["FAO EcoCrop", "NASA IMERG"],
      statut_validation: "valide",
      categorie: "Céréale brassicole",
      cycleJours: 110,
      besoinEauMm: "400 - 550 mm"
    },
    {
      plante_id: "trefle-violet-trifolium",
      nom: "Trèfle violet en couvert végétal",
      nomScientifique: "Trifolium pratense",
      pourquoi: "Régénération de l'azote organique et protection contre l'érosion des pentes en interculture.",
      confiance: 0.55,
      sources_utilisees: ["Relevés satellitaires Sentinel-2"],
      statut_validation: "non_valide",
      categorie: "Engrais vert légumineux",
      cycleJours: 90,
      besoinEauMm: "350 - 500 mm"
    }
  ],
  solInfo: {
    ph: 6.7,
    carboneOrganique: "2.5 % (bon équilibre)",
    texture: "Limono-argileuse",
    azote: "0.22 g/kg"
  }
};

export const MOCK_PLANTES_DETAILS: Record<string, PlanteDetail> = {
  "riz-oryza-sativa": {
    id: "riz-oryza-sativa",
    nom: "Riz pluvial (Vary gasy)",
    nomScientifique: "Oryza sativa L.",
    nomMalgache: "Vary gasy",
    famille: "Poaceae",
    statut_validation: "valide",
    pourquoiPlanter: "Base de la sécurité alimentaire locale, bonne résilience sur parcelles drainées avec amendement organique.",
    ceQuelleApprecie: [
      "Températures diurnes entre 22°C et 32°C",
      "Sols profonds riches en matière organique",
      "Alternance de pluies régulières et périodes d'ensoleillement"
    ],
    sesSensibilites: [
      "Sensible au gel et aux températures inférieures à 15°C au tallage",
      "Sensible à la sécheresse au moment de la floraison / épiaison",
      "Risque d'asphyxie racinaire en sol très compact sans aération"
    ],
    climatOptimal: "Tropical d'altitude et subhumide",
    rendementMoyen: "2.5 à 4.2 t/ha selon fertilisation",
    expertValidateur: "Dr. R. Rakotondrabe (Agronome CIRAD/FOFIFA)",
    dateValidation: "15 octobre 2026"
  },
  "manioc-manihot-esculenta": {
    id: "manioc-manihot-esculenta",
    nom: "Manioc",
    nomScientifique: "Manihot esculenta",
    nomMalgache: "Mangahazo",
    famille: "Euphorbiaceae",
    statut_validation: "valide",
    pourquoiPlanter: "Culture rustique et indispensable de soudure, produit même avec des précipitations irrégulières.",
    ceQuelleApprecie: [
      "Sols bien meubles et sablo-argileux",
      "Bonne luminosité journalière",
      "Climat chaud avec saison sèche marquée"
    ],
    sesSensibilites: [
      "Engorgement d'eau prolongé (pourriture des racines tubéreuses)",
      "Virose de la mosaïque africaine du manioc transmise par les aleurodes"
    ],
    climatOptimal: "Tropical et subtropical sec à subhumide",
    rendementMoyen: "10 à 22 t/ha de tubercules frais",
    expertValidateur: "Pr. H. Ramanantsoa (Phytopathologiste)",
    dateValidation: "2 novembre 2026"
  },
  "haricot-niebe-vigna": {
    id: "haricot-niebe-vigna",
    nom: "Niébé / Haricot à œil noir",
    nomScientifique: "Vigna unguiculata",
    nomMalgache: "Lojy",
    famille: "Fabaceae",
    statut_validation: "non_valide",
    pourquoiPlanter: "Enrichissement direct du sol en azote grâce aux nodosités rhizobiennes, cycle végétatif très court.",
    ceQuelleApprecie: [
      "Températures chaudes (> 20°C)",
      "Sols bien aérés même pauvres"
    ],
    sesSensibilites: [
      "Sols saturés en eau",
      "Pucerons et charançons lors du stockage des grains"
    ],
    climatOptimal: "Tropical chaud",
    rendementMoyen: "0.8 à 1.5 t/ha de grains secs"
  }
};

export const MOCK_HISTORIQUE: HistoriqueClimatique = {
  points: [
    { date: "2025-01", pluieMm: 240, temperature: 22.1, ndvi: 0.68 },
    { date: "2025-03", pluieMm: 180, temperature: 21.4, ndvi: 0.72 },
    { date: "2025-05", pluieMm: 35, temperature: 17.2, ndvi: 0.58 },
    { date: "2025-07", pluieMm: 12, temperature: 14.5, ndvi: 0.44 },
    { date: "2025-09", pluieMm: 18, temperature: 18.0, ndvi: 0.40 },
    { date: "2025-11", pluieMm: 110, temperature: 21.0, ndvi: 0.55 },
    { date: "2026-01", pluieMm: 290, temperature: 22.8, ndvi: 0.74 },
    { date: "2026-03", pluieMm: 210, temperature: 21.9, ndvi: 0.76 },
    { date: "2026-05", pluieMm: 28, temperature: 16.9, ndvi: 0.60 },
    { date: "2026-07", pluieMm: 9, temperature: 14.1, ndvi: 0.42 },
    { date: "2026-09", pluieMm: 22, temperature: 18.6, ndvi: 0.43 },
    { date: "2026-10", pluieMm: 85, temperature: 20.4, ndvi: 0.51 }
  ],
  evenements: [
    {
      type: "Sécheresse modérée (SPI -1.4)",
      date: "Juillet - Septembre 2025",
      description: "Déficit hydrique hivernal supérieur à 35% par rapport aux normales 1991-2020.",
      source: "NASA POWER / SPI CHIRPS"
    },
    {
      type: "Pluie extrême (Percentile 98)",
      date: "14 Janvier 2026",
      description: "Précipitations de 142 mm en 24h associées à une dépression tropicale.",
      source: "NASA GPM IMERG"
    }
  ]
};

export const MOCK_PREVISIONS: PrevisionSaisonniere = {
  description: "Projection saisonnière probabiliste : les valeurs affichent l'intervalle probable (percentiles 10 à 90) traduisant l'incertitude inhérente au climat.",
  series: [
    { mois: "Déc 2026", pluieMin: 140, pluieMediane: 210, pluieMax: 290, tempMin: 19.5, tempMediane: 22.0, tempMax: 24.5 },
    { mois: "Jan 2027", pluieMin: 180, pluieMediane: 270, pluieMax: 360, tempMin: 20.0, tempMediane: 22.8, tempMax: 25.2 },
    { mois: "Fév 2027", pluieMin: 160, pluieMediane: 240, pluieMax: 330, tempMin: 19.8, tempMediane: 22.5, tempMax: 25.0 },
    { mois: "Mar 2027", pluieMin: 110, pluieMediane: 175, pluieMax: 250, tempMin: 18.5, tempMediane: 21.2, tempMax: 23.8 },
    { mois: "Avr 2027", pluieMin: 40, pluieMediane: 75, pluieMax: 120, tempMin: 16.0, tempMediane: 18.8, tempMax: 21.5 },
    { mois: "Mai 2027", pluieMin: 10, pluieMediane: 30, pluieMax: 55, tempMin: 14.0, tempMediane: 16.5, tempMax: 19.0 }
  ]
};

export const MOCK_ALERTES: AlerteAgricole[] = [
  {
    id: "alt_001",
    type: "semis",
    titre: "Fenêtre optimale de semis de maïs et riz pluvial",
    description: "Les précipitations cumulées des 10 derniers jours dépassent le seuil de 45 mm requis pour une bonne germination sans risque de dessèchement.",
    date: "10 Novembre 2026",
    source: "NASA GPM & Direction de la Météorologie",
    severite: "info",
    conseilAction: "Engager le hersage et le semis dans les 5 jours à venir."
  },
  {
    id: "alt_002",
    type: "secheresse",
    titre: "Vigilance sécheresse précoce de mi-saison",
    description: "Anomalie négative du SPI détectée dans le district sud. Risque de stress hydrique sur sols sableux.",
    date: "8 Novembre 2026",
    source: "NASA SMAP humidité du sol",
    severite: "vigilance",
    conseilAction: "Renforcer le paillage protecteur pour limiter l'évaporation du sol."
  },
  {
    id: "alt_003",
    type: "cyclone",
    titre: "Système dépressionnaire sous surveillance dans l'Océan Indien",
    description: "Trajectoire IBTrACS modélisée indiquant un passage potentiel à 350 km des côtes dans 7 jours.",
    date: "12 Novembre 2026",
    source: "Centre Météorologique Régional Spécialisé (CMRS)",
    severite: "alerte",
    conseilAction: "Nettoyer les canaux d'évacuation d'eau des parcelles basses."
  },
  {
    id: "alt_004",
    type: "maladie",
    titre: "Vigilance mildiou et pyriculariose",
    description: "Conditions thermiques et humidité relative nocturne supérieures à 85% favorables aux attaques cryptogamiques.",
    date: "5 Novembre 2026",
    source: "Modèle épidémiologique CIRAD / FAO",
    severite: "vigilance",
    conseilAction: "Inspecter le revers des feuilles au lever du soleil et contacter un conseiller agricole."
  }
];

export const MOCK_ENVIRONNEMENT: IndicateursEnvironnement = {
  carboneStockeTotal: "1.42 Mt CO2eq",
  reservesHydriquesPct: 68,
  vegetationSainePct: 76,
  zones: [
    {
      region: "Analamanga (Hautes Terres)",
      phMoyen: 5.4,
      carboneTonnesHa: 48.2,
      humiditeSolPct: 64,
      stressNdvi: "Végétation vigoureuse",
      foyersActifs: 2
    },
    {
      region: "Vakinankaratra",
      phMoyen: 5.8,
      carboneTonnesHa: 54.1,
      humiditeSolPct: 71,
      stressNdvi: "Optimal",
      foyersActifs: 1
    },
    {
      region: "Atsinanana (Côte Est)",
      phMoyen: 5.1,
      carboneTonnesHa: 62.0,
      humiditeSolPct: 82,
      stressNdvi: "Stress hydrique excédentaire",
      foyersActifs: 5
    },
    {
      region: "Luxembourg & Grande Région",
      phMoyen: 6.7,
      carboneTonnesHa: 78.5,
      humiditeSolPct: 58,
      stressNdvi: "Normal de saison",
      foyersActifs: 0
    }
  ]
};

export const MOCK_CARTE_ETAT: CarteRisquesEtat = {
  dateMiseAJour: "Novembre 2026",
  regions: [
    {
      code: "REG-01",
      nom: "Analamanga",
      niveauRisque: "modere",
      indiceResilience: 71,
      populationAgricole: 450000,
      prioriteIntervention: "Appui à la diversification légumineuse et agroforesterie",
      coordonnees: [-18.8792, 47.5079]
    },
    {
      code: "REG-02",
      nom: "Androy (Grand Sud)",
      niveauRisque: "critique",
      indiceResilience: 34,
      populationAgricole: 320000,
      prioriteIntervention: "Urgence semences résistantes à la sécheresse (sorgho, niébé)",
      coordonnees: [-24.8, 45.3]
    },
    {
      code: "REG-03",
      nom: "Atsinanana",
      niveauRisque: "eleve",
      indiceResilience: 58,
      populationAgricole: 280000,
      prioriteIntervention: "Protection contre les crues et ravines d'érosion",
      coordonnees: [-18.15, 49.4]
    },
    {
      code: "REG-LU",
      nom: "Luxembourg Gutland / Oesling",
      niveauRisque: "faible",
      indiceResilience: 89,
      populationAgricole: 4200,
      prioriteIntervention: "Transition vers couverts d'interculture et réduction des intrants",
      coordonnees: [49.6116, 6.1319]
    }
  ]
};
