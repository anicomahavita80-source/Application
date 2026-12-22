import type { ReponseRecommandations, PlanteDetail, AlerteAgricole, Parcelle, IndicateurRegion, FoyerMaladie, PrevisionClimat } from "./types";

// Lieux de démonstration convenus avec l'équipe (C7)
export const LIEUX_DEMO = {
  madagascar: {
    nom: "Vakinankaratra, Madagascar",
    lat: -19.865,
    lon: 47.033,
    description: "Hautes Terres centrales de Madagascar, climat tropical d'altitude"
  },
  europe: {
    nom: "Luxembourg / Région agricole",
    lat: 49.6116,
    lon: 6.1319,
    description: "Zone tempérée européenne, sols bruns limoneux"
  }
};

export const MOCK_PLANTES_DETAILS: Record<string, PlanteDetail> = {
  "manioc_mg": {
    id: "manioc_mg",
    nom_commun: "Manioc doux (Mahogo)",
    nom_scientifique: "Manihot esculenta",
    pourquoi: "Résistance éprouvée aux déficits hydriques temporaires et forte adaptation aux sols ferrallitiques.",
    ce_qu_elle_apprecie: ["Ensoleillement généreux", "Sols bien drainés", "Climat chaud"],
    sensibilites: ["Gelées", "Asphyxie racinaire en terrain gorgé d'eau", "Mosaïque africaine du manioc"],
    statut_validation: "valide",
    expert_validateur: "Dr. R. Rakotondrabe (Agronome CIRAD/FOFIFA)",
    cycle_vegetatif_jours: 240,
    calendrier_semis: "Octobre à Décembre (début de saison des pluies)",
    besoins_eau_mm: 600,
    ph_sol_optimal: "5.5 à 6.8",
    risques_maladies_frequentes: ["Mosaïque africaine", "Anthracnose"]
  },
  "mais_pop": {
    id: "mais_pop",
    nom_commun: "Maïs pluvial local",
    nom_scientifique: "Zea mays",
    pourquoi: "Bonne correspondance avec le cycle des pluies prévu pour les 90 prochains jours.",
    ce_qu_elle_apprecie: ["Sols riches en azote", "Chaleur modérée", "Pluviométrie régulière au stade floraison"],
    sensibilites: ["Sécheresse au stade de la panicule", "Chenille légionnaire d'automne"],
    statut_validation: "valide",
    expert_validateur: "M. Dupont (Chambre d'Agriculture)",
    cycle_vegetatif_jours: 110,
    calendrier_semis: "Novembre à Janvier",
    besoins_eau_mm: 500,
    ph_sol_optimal: "6.0 à 7.2",
    risques_maladies_frequentes: ["Helminthosporiose", "Rouille commune"]
  },
  "niebe_local": {
    id: "niebe_local",
    nom_commun: "Niébé fixateur d'azote",
    nom_scientifique: "Vigna unguiculata",
    pourquoi: "Enrichit le sol en azote organique tout en assurant une récolte précoce même en cas de faible pluie.",
    ce_qu_elle_apprecie: ["Sols pauvres", "Chaleur", "Association avec céréales"],
    sensibilites: ["Pourriture grise en atmosphère très humide prolongée"],
    statut_validation: "valide",
    expert_validateur: "Dr. S. Ramanantsoa (Ingénieur Agro-écologue)",
    cycle_vegetatif_jours: 75,
    calendrier_semis: "Novembre à Février",
    besoins_eau_mm: 350,
    ph_sol_optimal: "5.5 à 7.0",
    risques_maladies_frequentes: ["Pucerons", "Cercosporiose"]
  },
  "blé_hiver": {
    id: "blé_hiver",
    nom_commun: "Blé d'hiver rustique",
    nom_scientifique: "Triticum aestivum",
    pourquoi: "Excellente couverture hivernale et valorisation optimale de l'humidité résiduelle du sol.",
    ce_qu_elle_apprecie: ["Sols limono-argileux", "Hivers frais avec vernalisation"],
    sensibilites: ["Fusariose de l'épi par temps doux et pluvieux", "Sécheresse tardive au remplissage du grain"],
    statut_validation: "valide",
    expert_validateur: "Ing. Cl. Schmit (Expert céréales)",
    cycle_vegetatif_jours: 260,
    calendrier_semis: "Octobre à Novembre",
    besoins_eau_mm: 450,
    ph_sol_optimal: "6.2 à 7.5",
    risques_maladies_frequentes: ["Septoriose", "Rouille brune"]
  },
  "sorgho_grain": {
    id: "sorgho_grain",
    nom_commun: "Sorgho grain adapté sécheresse",
    nom_scientifique: "Sorghum bicolor",
    pourquoi: "Alternative résiliente au maïs nécessitant 30% d'eau en moins lors des épisodes chauds.",
    ce_qu_elle_apprecie: ["Températures élevées", "Faible apport azoté"],
    sensibilites: ["Sols compactés et froids lors de la levée"],
    statut_validation: "non_valide", // Fiche en cours de validation par agronome
    expert_validateur: "En attente de relecture agronomique",
    cycle_vegetatif_jours: 120,
    calendrier_semis: "Avril à Mai (Europe) / Novembre (Madagascar)",
    besoins_eau_mm: 400,
    ph_sol_optimal: "5.5 à 7.5",
    risques_maladies_frequentes: ["Charbon", "Mildiou du sorgho"]
  }
};

export const MOCK_RECOMMANDATIONS_COMPLETES: ReponseRecommandations = {
  degrade: false,
  parcelle_id: "parcelle-demo-01",
  timestamp: new Date().toISOString(),
  message: "Analyse croisée réussie (satellite, photo de terrain, historiques climatiques).",
  sources_statut: {
    satellite: "disponible",
    photo: "disponible",
    historique: "disponible"
  },
  recommandations: [
    {
      plante_id: "manioc_mg",
      nom_commun: "Manioc doux (Mahogo)",
      pourquoi: "Le sol détecté est sablo-argileux et le modèle climatique anticipe un épisode de faible pluviométrie sous 60 jours.",
      confiance: 0.85, // Elevée (> 0.7)
      sources_utilisees: ["satellite", "photo", "historique"],
      statut_validation: "valide",
      rendement_estime: "18-22 t/ha",
      besoin_eau: "Modéré (résistant au sec)",
      type_sol_ideal: "Limon drainant",
      cycle_croissance_jours: 240,
      avertissements: []
    },
    {
      plante_id: "niebe_local",
      nom_commun: "Niébé fixateur d'azote",
      pourquoi: "Idéal en culture dérobée pour régénérer le taux d'azote organique suite à la jachère observée sur l'image.",
      confiance: 0.78, // Elevée (> 0.7)
      sources_utilisees: ["photo", "satellite"],
      statut_validation: "valide",
      rendement_estime: "1.2-1.8 t/ha",
      besoin_eau: "Faible",
      type_sol_ideal: "Tout type bien drainé",
      cycle_croissance_jours: 75,
      avertissements: ["Surveiller la présence de pucerons en période sèche."]
    },
    {
      plante_id: "sorgho_grain",
      nom_commun: "Sorgho grain adapté sécheresse",
      pourquoi: "La pente douce du terrain et les prévisions d'anomalie de température favorisent un cycle court estival.",
      confiance: 0.58, // Moyenne (0.4 - 0.7)
      sources_utilisees: ["satellite", "historique"],
      statut_validation: "non_valide", // Fiche pas encore validée par un expert
      rendement_estime: "3.5-5 t/ha",
      besoin_eau: "Faible à moyen",
      type_sol_ideal: "Sols profonds",
      cycle_croissance_jours: 120,
      avertissements: ["Fiche en cours de relecture par les experts agronomes partenaires."]
    }
  ]
};

export const MOCK_RECOMMANDATIONS_DEGRADEES: ReponseRecommandations = {
  degrade: true,
  parcelle_id: "parcelle-demo-degrade",
  timestamp: new Date().toISOString(),
  message: "Données satellites partielles suite à couverture nuageuse persistante. Précision réduite.",
  sources_statut: {
    satellite: "indisponible",
    photo: "disponible",
    historique: "disponible"
  },
  recommandations: [
    {
      plante_id: "niebe_local",
      nom_commun: "Niébé fixateur d'azote",
      pourquoi: "Recommandation estimée principalement sur l'analyse de texture de sol de la photo envoyée.",
      confiance: 0.38, // Faible (< 0.4)
      sources_utilisees: ["photo", "historique"],
      statut_validation: "valide",
      rendement_estime: "Donnée non disponible sans satellite",
      besoin_eau: "Faible",
      avertissements: ["Précision réduite en raison de l'absence de capteurs satellites récents."]
    }
  ]
};

export const MOCK_PARCELLES_AGRICULTEUR: Parcelle[] = [
  {
    id: "p1",
    nom: "Parcelle Nord - Vakinankaratra",
    latitude: -19.865,
    longitude: 47.033,
    superficieHa: 2.4,
    cultures_actuelles: ["Manioc", "Niébé"],
    date_creation: "2026-09-12",
    derniere_analyse: "2026-11-10",
    derniere_recommandation: "Manioc doux (Mahogo)"
  },
  {
    id: "p2",
    nom: "Parcelle Rivière - Luxembourg",
    latitude: 49.6116,
    longitude: 6.1319,
    superficieHa: 4.8,
    cultures_actuelles: ["Blé d'hiver"],
    date_creation: "2026-08-20",
    derniere_analyse: "2026-11-05",
    derniere_recommandation: "Blé d'hiver rustique"
  }
];

export const MOCK_ALERTES_AGRICOLES: AlerteAgricole[] = [
  {
    id: "alt-1",
    titre: "Sécheresse prolongée prévue (Indice SPI -1.6)",
    type: "secheresse",
    severite: "attention",
    message: "Déficit pluviométrique de 45% attendu sur les 3 prochaines semaines. Privilégier un paillage ou un décalage de semis.",
    date: "12 nov. 2026",
    source: "NASA POWER / Modèle Agro-Climatique Dev 2"
  },
  {
    id: "alt-2",
    titre: "Risque de maladie foliaire : conditions favorables",
    type: "maladie",
    severite: "attention",
    message: "Hypothèse : humidité supérieure à 85% pendant 48h. Conditions propices au développement de la cercosporiose. Consulter un conseiller agricole avant traitement.",
    date: "11 nov. 2026",
    source: "Capteurs locaux & Modèle IA sanitaire Dev 3"
  },
  {
    id: "alt-3",
    titre: "Période optimale de semis",
    type: "semis",
    severite: "info",
    message: "Fenêtre d'ensemencement recommandée pour les légumineuses entre le 18 et le 25 novembre suite au retour attendu des averses.",
    date: "10 nov. 2026",
    source: "Calendrier agronomique TerraLux"
  },
  {
    id: "alt-4",
    titre: "Avis cyclonique océan Indien - Veille active",
    type: "cyclone",
    severite: "critique",
    message: "Dépression tropicale surveillée à 450 km à l'Est. Rafales de vent et fortes pluies possibles d'ici 5 jours.",
    date: "09 nov. 2026",
    source: "IBTrACS / Météo Madagascar"
  }
];

export const MOCK_PREVISIONS_CLIMAT: PrevisionClimat[] = [
  {
    periode: "Septembre",
    pluviometrie_historique_mm: 35,
    pluviometrie_prevue_min: 25,
    pluviometrie_prevue_moy: 38,
    pluviometrie_prevue_max: 50,
    temperature_moyenne_c: 19.5,
    temperature_min_c: 12.0,
    temperature_max_c: 26.0,
    indice_secheresse_spi: -0.8,
    confiance: 0.92
  },
  {
    periode: "Octobre",
    pluviometrie_historique_mm: 65,
    pluviometrie_prevue_min: 50,
    pluviometrie_prevue_moy: 68,
    pluviometrie_prevue_max: 90,
    temperature_moyenne_c: 21.2,
    temperature_min_c: 14.5,
    temperature_max_c: 28.5,
    indice_secheresse_spi: -0.2,
    confiance: 0.88
  },
  {
    periode: "Novembre (Actuel)",
    pluviometrie_historique_mm: 130,
    pluviometrie_prevue_min: 80,
    pluviometrie_prevue_moy: 110,
    pluviometrie_prevue_max: 145,
    temperature_moyenne_c: 23.0,
    temperature_min_c: 16.0,
    temperature_max_c: 30.0,
    indice_secheresse_spi: -1.2,
    confiance: 0.81
  },
  {
    periode: "Décembre (Prévision)",
    pluviometrie_historique_mm: 220,
    pluviometrie_prevue_min: 160,
    pluviometrie_prevue_moy: 210,
    pluviometrie_prevue_max: 270,
    temperature_moyenne_c: 24.1,
    temperature_min_c: 18.0,
    temperature_max_c: 31.0,
    indice_secheresse_spi: -0.5,
    confiance: 0.73
  },
  {
    periode: "Janvier (Prévision)",
    pluviometrie_historique_mm: 280,
    pluviometrie_prevue_min: 190,
    pluviometrie_prevue_moy: 260,
    pluviometrie_prevue_max: 340,
    temperature_moyenne_c: 24.3,
    temperature_min_c: 18.5,
    temperature_max_c: 31.2,
    indice_secheresse_spi: -0.1,
    confiance: 0.65
  }
];

export const MOCK_INDICATEURS_ETAT: IndicateurRegion[] = [
  {
    region: "Vakinankaratra",
    pays: "Madagascar",
    sols_degres_erosion: "sévère",
    reserve_eau_pourcent: 42,
    indice_vegetation_ndvi: 0.52,
    carbone_stocke_t_ha: 68.4,
    niveau_risque_global: "eleve",
    priorites_action: [
      "Reboisement des versants à forte pente (lutte anti-lavaka)",
      "Appui aux cultures tolérantes à la sécheresse (manioc, sorgho)",
      "Gestion concertée des barrages d'irrigation rizicoles"
    ]
  },
  {
    region: "Atsinanana",
    pays: "Madagascar",
    sols_degres_erosion: "modéré",
    reserve_eau_pourcent: 78,
    indice_vegetation_ndvi: 0.74,
    carbone_stocke_t_ha: 142.1,
    niveau_risque_global: "modere",
    priorites_action: [
      "Surveillance côtière des cyclones saisonniers",
      "Protection de la canopée agro-forestière (vanille, girofle)",
      "Drainage des parcelles basses contre les inondations"
    ]
  },
  {
    region: "Plateau de Luxembourg",
    pays: "Luxembourg",
    sols_degres_erosion: "faible",
    reserve_eau_pourcent: 65,
    indice_vegetation_ndvi: 0.68,
    carbone_stocke_t_ha: 89.2,
    niveau_risque_global: "faible",
    priorites_action: [
      "Maintien des couverts végétaux hivernaux",
      "Réduction des intrants chimiques à proximité des cours d'eau"
    ]
  }
];

export const MOCK_FOYERS_MALADIES: FoyerMaladie[] = [
  {
    id: "foyer-1",
    maladie: "Chenille légionnaire d'automne (Spodoptera frugiperda)",
    cultures_hotes: ["Maïs", "Sorgho"],
    region: "Antsirabe II, Vakinankaratra",
    nb_cas_agreges: 124,
    niveau_risque: "eleve",
    date_signalement: "2026-11-08"
  },
  {
    id: "foyer-2",
    maladie: "Mosaïque africaine du manioc (CMD)",
    cultures_hotes: ["Manioc"],
    region: "Betafo",
    nb_cas_agreges: 45,
    niveau_risque: "moyen",
    date_signalement: "2026-11-02"
  },
  {
    id: "foyer-3",
    maladie: "Rouille jaune des céréales (Puccinia striiformis)",
    cultures_hotes: ["Blé", "Triticale"],
    region: "Canton de Clervaux, Luxembourg",
    nb_cas_agreges: 18,
    niveau_risque: "faible",
    date_signalement: "2026-10-28"
  }
];
