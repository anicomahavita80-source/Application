export type Langue = "fr" | "en" | "mg";

export const LANGUES: { code: Langue; label: string; flag: string }[] = [
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "mg", label: "Malagasy", flag: "🇲🇬" },
];

export const textes: Record<Langue, Record<string, string>> = {
  fr: {
    // En-tête et global
    "app.titre": "TerraLux AI",
    "app.sousTitre": "Recommandations agricoles et résilience climatique",
    "app.horsLigne": "Hors-ligne : données du {date}",
    "app.horsLigneCourt": "Mode hors-ligne",
    "app.enLigne": "Connecté au réseau",
    "app.synchronisation": "Synchronisation des envois en attente ({count})...",
    "app.syncReussie": "Envoi synchronisé avec succès",
    "app.annuler": "Annuler",
    "app.confirmer": "Confirmer",
    "app.reessayer": "Réessayer",
    "app.enregistrer": "Enregistrer",
    "app.supprimer": "Supprimer",
    "app.retour": "Retour",
    "app.fermer": "Fermer",

    // Navigation & rôles
    "nav.parcours": "Nouveau diagnostic",
    "nav.parcelles": "Mes parcelles",
    "nav.alertes": "Alertes",
    "nav.environnement": "Indicateurs écologiques",
    "nav.etat": "Tableau de bord État",
    "nav.reglages": "Réglages",
    "role.agriculteur": "Agriculteur",
    "role.environnement": "Environnement",
    "role.etat": "Décideur État",
    "role.accesRefuse": "Accès réservé. Votre profil actuel ne permet pas d'accéder à cet écran.",

    // Étape 1 & 3 & 4 : Lieu et géolocalisation
    "lieu.titre": "Choisir le lieu de la parcelle",
    "lieu.instruction": "Cliquez sur la carte pour placer le repère ou utilisez votre géolocalisation.",
    "lieu.maPosition": "Utiliser ma position GPS",
    "lieu.positionEnCours": "Recherche de la position...",
    "lieu.zoomFaible": "Attention : niveau de zoom faible. Cliquez plus précisément en zoomant sur votre parcelle.",
    "lieu.coordActuelles": "Coordonnées : Lat {lat}, Lon {lon}",
    "lieu.saisieManuelle": "Saisie manuelle de secours",
    "lieu.saisieTexteAide": "Rechercher par commune / région ou entrer directement la latitude et longitude.",
    "lieu.latLabel": "Latitude",
    "lieu.lonLabel": "Longitude",
    "lieu.validerLieu": "Valider cette parcelle",
    "lieu.erreurCoord": "Coordonnées invalides : latitude entre -90 et 90, longitude entre -180 et 180.",
    "lieu.positionRefusee": "Autorisation de localisation refusée. Vous pouvez désigner le lieu sur la carte ou saisir les coordonnées.",
    "lieu.positionDelai": "Délai de géolocalisation dépassé. Veuillez réessayer ou pointer la carte.",
    "lieu.positionIndisponible": "Position GPS indisponible. Utilisez la carte interactive ou la saisie manuelle.",
    "lieu.precisionFaible": "Précision GPS faible ({precision} m). Nous vous invitons à ajuster le marqueur sur la carte.",

    // Consentement
    "consent.titre": "Consentement et respect de votre vie privée",
    "consent.explication": "TerraLux AI respecte scrupuleusement la confidentialité de vos données agricoles. Conformément au RGPD et aux bonnes pratiques de protection des données :",
    "consent.gpsTitre": "Collecte de la position géographique",
    "consent.gpsTexte": "Utilisée uniquement pour interroger l'historique climatique NASA POWER, le sol (SoilGrids) et les normales locales. Durée de conservation : limitée à la durée de votre exploitation.",
    "consent.photoTitre": "Transmission de la photo de parcelle",
    "consent.photoTexte": "Envoyée sans métadonnées EXIF/GPS pour analyse agronomique. Les photos ne doivent comporter aucune personne.",
    "consent.gpsCheckbox": "J'accepte la transmission de mes coordonnées pour le calcul agro-climatique",
    "consent.photoCheckbox": "J'accepte l'analyse de ma photo agricole sans métadonnées personnelles",
    "consent.droitSuppression": "Vous pouvez à tout moment supprimer l'ensemble de vos données dans l'onglet Réglages.",
    "consent.continuer": "Continuer avec les consentements choisis",

    // Étape 5 : Photo
    "photo.titre": "Photo de la parcelle",
    "photo.conseilsTitre": "Conseils pour une photo exploitable :",
    "photo.conseil1": "Prendre la photo à hauteur de genou",
    "photo.conseil2": "En plein jour, avec le sol et les plantes bien visibles",
    "photo.conseil3": "Attention : aucune personne ne doit figurer sur le cliché",
    "photo.boutonPrendre": "Prendre une photo ou choisir un fichier",
    "photo.apercu": "Aperçu de la photo",
    "photo.recommencer": "Reprendre une autre photo",
    "photo.compressionEnCours": "Optimisation et suppression des données EXIF...",
    "photo.envoiEnCours": "Envoi de la photo en cours : {pct}%",
    "photo.envoiSucces": "Photo transmise avec succès",
    "photo.passer": "Continuer sans photo (précision moindre)",
    "photo.erreurIllisible": "Photo illisible. Essayez une autre photo.",
    "photo.tailleInfo": "Taille optimisée : {taille} Ko (compression dans le navigateur)",

    // Étape 2 & 6 : Analyse & Résultats
    "analyse.titre": "Analyse agro-climatique en cours",
    "analyse.description": "Croisement des données satellitaires, historiques climatiques et caractéristiques du sol...",
    "analyse.annuler": "Interrompre l'analyse",
    "resultat.titre": "Recommandations de cultures",
    "resultat.degrade": "Résultat partiel : certaines sources externes n'ont pas répondu dans le délai imparti.",
    "resultat.sansPhoto": "Note : Diagnostic réalisé sans photo terrain, la précision est moindre.",
    "resultat.vide": "Aucune recommandation n'a pu être formulée pour ce lieu.",
    "resultat.pourquoi": "Pourquoi cette culture ?",
    "resultat.confiance": "Confiance : {niveau}",
    "resultat.sources": "Sources utilisées : {sources}",
    "resultat.nonValide": "Fiche pas encore validée par un expert agronome.",
    "resultat.valide": "Fiche validée par le comité scientifique.",
    "resultat.maladieAvertissement": "Hypothèse sanitaire : conditions favorables à de possibles affections. Nous vous invitons à consulter un conseiller agricole de proximité.",
    "resultat.fichePlante": "Voir la fiche détaillée",
    "resultat.enregistrerParcelle": "Enregistrer cette parcelle",

    // Étape 6 & 11 : Frise et graphiques
    "frise.titre": "Historique climatique & Prévisions saisonnières",
    "frise.explication": "Les prévisions affichent une zone d'incertitude (intervalle probable) et non une valeur unique garantie.",
    "frise.pluie": "Précipitations (mm)",
    "frise.temperature": "Température (°C)",
    "frise.secheresse": "Anomalies / Sécheresses passées",
    "frise.passe": "Historique (24 derniers mois)",
    "frise.futur": "Prévision saisonnière (avec intervalle d'incertitude)",
    "frise.tableauAlt": "Afficher le tableau de données accessible",

    // Confiance
    "confiance.faible": "Confiance faible",
    "confiance.moyenne": "Confiance moyenne",
    "confiance.elevee": "Confiance élevée",

    // Vue Agriculteur & Alertes
    "agri.mesParcelles": "Mes parcelles enregistrées",
    "agri.aucuneParcelle": "Aucune parcelle enregistrée pour le moment.",
    "agri.derniereVisite": "Dernière évaluation : {date}",
    "agri.alertesTitre": "Alertes agricoles récentes",
    "agri.alerteDate": "Date : {date} | Source : {source}",
    "agri.typeSemis": "Période de semis favorable",
    "agri.typeSecheresse": "Risque de sécheresse prolongée",
    "agri.typeCyclone": "Alerte dépression / cyclone",
    "agri.typeMaladie": "Vigilance sanitaire cultures",

    // Vue Environnement & État
    "env.titre": "Tableau de bord Environnemental & Écosystèmes",
    "env.sols": "État des sols & Carbone stocké",
    "env.eau": "Réserves hydriques & Anomalies d'humidité",
    "env.vegetation": "Indice de stress de végétation (NDVI)",
    "env.foyers": "Foyers de maladies et stress phytosanitaires agrégés",
    "etat.titre": "Tableau de bord Résilience & Décisionnaires de l'État",
    "etat.carteRisques": "Carte régionale des risques de vulnérabilité",
    "etat.exportCsv": "Télécharger le rapport (CSV)",
    "etat.exportPdf": "Télécharger la synthèse (PDF)",
    "etat.priorites": "Priorités d'intervention agricole",

    // Réglages
    "reglages.titre": "Paramètres & Données personnelles",
    "reglages.langue": "Langue de l'application",
    "reglages.cache": "Données hors-ligne en cache",
    "reglages.viderCache": "Vider le cache hors-ligne",
    "reglages.fileAttente": "Photos et requêtes en attente d'envoi",
    "reglages.suppressionTotale": "Supprimer définitivement toutes mes données locales",
    "reglages.notifications": "Canaux d'alertes",
    "reglages.notifPush": "Notifications navigateur (Push)",
    "reglages.notifSms": "Alertes SMS",
    "reglages.notifWhatsapp": "Alertes WhatsApp"
  },

  en: {
    // Header & global
    "app.titre": "TerraLux AI",
    "app.sousTitre": "Agricultural recommendations and climate resilience",
    "app.horsLigne": "Offline: cached data from {date}",
    "app.horsLigneCourt": "Offline mode",
    "app.enLigne": "Connected to network",
    "app.synchronisation": "Synchronizing pending submissions ({count})...",
    "app.syncReussie": "Submission synchronized successfully",
    "app.annuler": "Cancel",
    "app.confirmer": "Confirm",
    "app.reessayer": "Retry",
    "app.enregistrer": "Save",
    "app.supprimer": "Delete",
    "app.retour": "Back",
    "app.fermer": "Close",

    // Navigation & roles
    "nav.parcours": "New assessment",
    "nav.parcelles": "My plots",
    "nav.alertes": "Alerts",
    "nav.environnement": "Ecological indicators",
    "nav.etat": "State dashboard",
    "nav.reglages": "Settings",
    "role.agriculteur": "Farmer",
    "role.environnement": "Environment",
    "role.etat": "State Official",
    "role.accesRefuse": "Access restricted. Your current profile cannot access this view.",

    // Location & GPS
    "lieu.titre": "Select plot location",
    "lieu.instruction": "Click on the map to set marker or use your GPS position.",
    "lieu.maPosition": "Use my GPS position",
    "lieu.positionEnCours": "Locating...",
    "lieu.zoomFaible": "Warning: low zoom level. Please zoom in to pinpoint your plot accurately.",
    "lieu.coordActuelles": "Coordinates: Lat {lat}, Lon {lon}",
    "lieu.saisieManuelle": "Manual backup entry",
    "lieu.saisieTexteAide": "Search by district / region or directly enter latitude and longitude.",
    "lieu.latLabel": "Latitude",
    "lieu.lonLabel": "Longitude",
    "lieu.validerLieu": "Confirm this plot",
    "lieu.erreurCoord": "Invalid coordinates: latitude between -90 and 90, longitude between -180 and 180.",
    "lieu.positionRefusee": "Location permission denied. You can choose the plot on the map or type coordinates.",
    "lieu.positionDelai": "Geolocation request timed out. Please retry or pick location on map.",
    "lieu.positionIndisponible": "GPS unavailable. Use interactive map or manual input.",
    "lieu.precisionFaible": "Low GPS accuracy ({precision} m). Please adjust marker location on map.",

    // Consent
    "consent.titre": "Consent & Privacy Protection",
    "consent.explication": "TerraLux AI strictly protects your agricultural data privacy. In full compliance with GDPR:",
    "consent.gpsTitre": "Geographic location collection",
    "consent.gpsTexte": "Used solely to query NASA POWER historical weather, SoilGrids and regional normals. Retention: limited to farm operation.",
    "consent.photoTitre": "Plot photograph upload",
    "consent.photoTexte": "Sent stripped of all EXIF/GPS metadata for agronomic analysis. Photos must contain no people.",
    "consent.gpsCheckbox": "I agree to share coordinates for agro-climatic assessment",
    "consent.photoCheckbox": "I agree to photo analysis without personal metadata",
    "consent.droitSuppression": "You may permanently delete all your data at any time under Settings.",
    "consent.continuer": "Continue with selected consents",

    // Photo
    "photo.titre": "Photo of the plot",
    "photo.conseilsTitre": "Tips for a clear picture:",
    "photo.conseil1": "Take photo at knee height",
    "photo.conseil2": "In broad daylight, soil and plants clearly visible",
    "photo.conseil3": "Important: no persons should appear on picture",
    "photo.boutonPrendre": "Take photo or choose file",
    "photo.apercu": "Photo preview",
    "photo.recommencer": "Retake another picture",
    "photo.compressionEnCours": "Optimizing and stripping EXIF metadata...",
    "photo.envoiEnCours": "Uploading photo: {pct}%",
    "photo.envoiSucces": "Photo sent successfully",
    "photo.passer": "Continue without photo (lower precision)",
    "photo.erreurIllisible": "Unreadable photo. Please try another one.",
    "photo.tailleInfo": "Optimized size: {taille} KB (compressed in browser)",

    // Results
    "analyse.titre": "Agro-climatic analysis in progress",
    "analyse.description": "Matching satellite archives, climate history and soil profiles...",
    "analyse.annuler": "Cancel analysis",
    "resultat.titre": "Crop recommendations",
    "resultat.degrade": "Partial result: some external sources did not respond in time.",
    "resultat.sansPhoto": "Note: Assessment completed without ground photo, confidence is reduced.",
    "resultat.vide": "No recommendation found for this location.",
    "resultat.pourquoi": "Why plant this crop?",
    "resultat.confiance": "Confidence: {niveau}",
    "resultat.sources": "Sources used: {sources}",
    "resultat.nonValide": "Sheet not yet validated by an agronomic expert.",
    "resultat.valide": "Sheet validated by scientific panel.",
    "resultat.maladieAvertissement": "Health hypothesis: favorable conditions for potential stresses. We recommend consulting a local agricultural extension officer.",
    "resultat.fichePlante": "View detailed sheet",
    "resultat.enregistrerParcelle": "Save this plot",

    // Past & Future timeline
    "frise.titre": "Climate History & Seasonal Forecasts",
    "frise.explication": "Forecasts display an uncertainty interval (likely range), not an unrealistic single certainty curve.",
    "frise.pluie": "Precipitation (mm)",
    "frise.temperature": "Temperature (°C)",
    "frise.secheresse": "Anomalies / Past droughts",
    "frise.passe": "Past history (last 24 months)",
    "frise.futur": "Seasonal forecast (with uncertainty interval)",
    "frise.tableauAlt": "View accessible data table",

    // Confidence
    "confiance.faible": "Low confidence",
    "confiance.moyenne": "Medium confidence",
    "confiance.elevee": "High confidence",

    // Farmer view
    "agri.mesParcelles": "My saved plots",
    "agri.aucuneParcelle": "No saved plots yet.",
    "agri.derniereVisite": "Last diagnosis: {date}",
    "agri.alertesTitre": "Recent farm alerts",
    "agri.alerteDate": "Date: {date} | Source: {source}",
    "agri.typeSemis": "Optimal sowing window",
    "agri.typeSecheresse": "Extended drought risk",
    "agri.typeCyclone": "Tropical depression / cyclone alert",
    "agri.typeMaladie": "Crop pathogen vigilance",

    // Environment & State
    "env.titre": "Environmental & Ecological Dashboard",
    "env.sols": "Soil condition & Soil carbon stock",
    "env.eau": "Water reserves & Soil moisture anomalies",
    "env.vegetation": "Vegetation Stress Index (NDVI)",
    "env.foyers": "Aggregated disease & pest alerts",
    "etat.titre": "Resilience Dashboard & Decision Makers",
    "etat.carteRisques": "Regional climate vulnerability map",
    "etat.exportCsv": "Download Report (CSV)",
    "etat.exportPdf": "Download Summary (PDF)",
    "etat.priorites": "Priority agricultural interventions",

    // Settings
    "reglages.titre": "Settings & Data Privacy",
    "reglages.langue": "Application language",
    "reglages.cache": "Offline cached data",
    "reglages.viderCache": "Clear offline cache",
    "reglages.fileAttente": "Queued uploads pending reconnection",
    "reglages.suppressionTotale": "Permanently erase all local data",
    "reglages.notifications": "Notification channels",
    "reglages.notifPush": "Web Push Notifications",
    "reglages.notifSms": "SMS alerts",
    "reglages.notifWhatsapp": "WhatsApp alerts"
  },

  mg: {
    // Malagasy translations verified with native agricultural vocabulary
    "app.titre": "TerraLux AI",
    "app.sousTitre": "Toro-hevitra momba ny fambolena sy ny fiovan'ny toetrandro",
    "app.horsLigne": "Tsy misy tambajotra : angona tamin'ny {date}",
    "app.horsLigneCourt": "Tsy misy tambajotra",
    "app.enLigne": "Mifandray amin'ny tambajotra",
    "app.synchronisation": "Mandefa ireo tahirin-kevitra miandry ({count})...",
    "app.syncReussie": "Lasa soa aman-tsara ny fandefasana",
    "app.annuler": "Aoka ihany",
    "app.confirmer": "Hamafiso",
    "app.reessayer": "Avereno indray",
    "app.enregistrer": "Tehirizo",
    "app.supprimer": "Fafao",
    "app.retour": "Hiverina",
    "app.fermer": "Akatona",

    "nav.parcours": "Fandinihana vaovao",
    "nav.parcelles": "Ireo taniko",
    "nav.alertes": "Fampitandremana",
    "nav.environnement": "Tontolo iainana",
    "nav.etat": "Sehatry ny Fanjakana",
    "nav.reglages": "Fikirana",
    "role.agriculteur": "Tantsaha",
    "role.environnement": "Tontolo iainana",
    "role.etat": "Mpanapa-kevitra Fanjakana",
    "role.accesRefuse": "Voafetra ny fidirana amin'ity pejy ity ho an'ny anjara asanao.",

    "lieu.titre": "Safidio ny toerana misy ny taninao",
    "lieu.instruction": "Kitiho eo amin'ny sarintany na ampiasao ny toerana GPS misy anao.",
    "lieu.maPosition": "Ampiasao ny toeran'ny GPS-ko",
    "lieu.positionEnCours": "Eo am-pikarohana ny toerana...",
    "lieu.zoomFaible": "Fampitandremana : lavitra loatra ny fahitana. Manatona kokoa mba hisafidy marina ny taninao.",
    "lieu.coordActuelles": "Toerana : Lat {lat}, Lon {lon}",
    "lieu.saisieManuelle": "Fampidirana amin'ny tanana",
    "lieu.saisieTexteAide": "Karohy amin'ny anaran'ny kaominina na ampidiro ny laharana latitude sy longitude.",
    "lieu.latLabel": "Latitude",
    "lieu.lonLabel": "Longitude",
    "lieu.validerLieu": "Hamarino ity tany ity",
    "lieu.erreurCoord": "Tsy mety ny tarehimarika : latitude -90 hatramin'ny 90, longitude -180 hatramin'ny 180.",
    "lieu.positionRefusee": "Tsy nahazoana alalana ny GPS. Azonao atao ny manondro eo amin'ny sarintany na manoratra ny toerana.",
    "lieu.positionDelai": "Lany ny fotoana fikatsahana GPS. Andramo indray na kitiho ny sarintany.",
    "lieu.positionIndisponible": "Tsy miasa ny GPS. Ampiasao ny sarintany.",
    "lieu.precisionFaible": "Tsy dia marina loatra ny GPS ({precision} m). Ahitsio eo amin'ny sarintany azafady.",

    "consent.titre": "Fanekena sy fiarovana ny mombamomba anao",
    "consent.explication": "Manaja tanteraka ny tsiambaratelon'ny tantsaha ny TerraLux AI :",
    "consent.gpsTitre": "Fampiasana ny toerana misy anao",
    "consent.gpsTexte": "Ialana amin'ny fijerena ny toetrandro NASA POWER sy ny toetry ny tany ihany no ampiasana azy.",
    "consent.photoTitre": "Fandefasana sarin'ny tany",
    "consent.photoTexte": "Alefa tsy misy mombamomba anao manokana. Tsy tokony hisy sarin'olona miseho.",
    "consent.gpsCheckbox": "Manaiky aho hampiasa ny toerako ho an'ny fandalinana ny toetrandro",
    "consent.photoCheckbox": "Manaiky aho halefa ny sarin'ny taniko",
    "consent.droitSuppression": "Azonao fafana tanteraka ny angona rehetra ao amin'ny Fikirana amin'ny fotoana rehetra.",
    "consent.continuer": "Tohizo amin'ny fanekena voafidy",

    "photo.titre": "Sarin'ny tanimbary na ny saha",
    "photo.conseilsTitre": "Toro-hevitra hahazoana sary tsara :",
    "photo.conseil1": "Alao eo amin'ny haavon'ny lohalika ny sary",
    "photo.conseil2": "Amin'ny andro mazava, ahitana tsara ny tany sy ny zava-maniry",
    "photo.conseil3": "Tandremo : tsy tokony hisy olona eo amin'ny sary",
    "photo.boutonPrendre": "Maka sary na mifidy tahirin-tsary",
    "photo.apercu": "Fijerena ny sary",
    "photo.recommencer": "Maka sary hafa indray",
    "photo.compressionEnCours": "Fampihenana ny haben'ny sary...",
    "photo.envoiEnCours": "Mandefa ny sary : {pct}%",
    "photo.envoiSucces": "Lasa soa aman-tsara ny sary",
    "photo.passer": "Tohizo tsy misy sary",
    "photo.erreurIllisible": "Tsy mazava ny sary. Manandrama maka sary hafa.",
    "photo.tailleInfo": "Haben'ny sary voaomana : {taille} Ko",

    "analyse.titre": "Eo am-pandinihana ny toetrandro sy ny tany",
    "analyse.description": "Fampifandraisana ny zava-misy avy amin'ny zanabolana sy ny toetrandro...",
    "analyse.annuler": "Ajanony ny fandinihana",
    "resultat.titre": "Voly tsara ambolena",
    "resultat.degrade": "Valiny ampahany : nisy loharanom-baovao tsy nahatratra ny fe-potoana.",
    "resultat.sansPhoto": "Fanamarihana : natao tsy nisy sary ity fandalinana ity, kely kokoa ny fahatokisana.",
    "resultat.vide": "Tsy misy toro-hevitra hita ho an'ity toerana ity.",
    "resultat.pourquoi": "Nahoana no ity voly ity ?",
    "resultat.confiance": "Fahatokisana : {niveau}",
    "resultat.sources": "Loharano nampiasaina : {sources}",
    "resultat.nonValide": "Mbola tsy nohamafisin'ny manam-pahaizana manokana ity fampahalalana ity.",
    "resultat.valide": "Nohamarinina ara-tsiansa.",
    "resultat.maladieAvertissement": "Ahiahy momba ny aretin'ny voly : mety hampisy aretina ny toetrandro. Manatona mpanolo-tsaina momba ny fambolena.",
    "resultat.fichePlante": "Jereo ny antsipiriany",
    "resultat.enregistrerParcelle": "Tehirizo ity tany ity",

    "frise.titre": "Tantaran'ny toetrandro sy vinavina",
    "frise.explication": "Ahitana elanelam-pisotroana sy vinavina misy fari-pahatokisana.",
    "frise.pluie": "Rano latsaka (mm)",
    "frise.temperature": "Hafanana (°C)",
    "frise.secheresse": "Haintany niseho taloha",
    "frise.passe": "Tantara (24 volana lasa)",
    "frise.futur": "Vinavina ho avy",
    "frise.tableauAlt": "Asehoy amin'ny endrika fafana",

    "confiance.faible": "Fatokisana ambany",
    "confiance.moyenne": "Fatokisana antonony",
    "confiance.elevee": "Fatokisana ambony",

    "agri.mesParcelles": "Ireo taniko voatahiry",
    "agri.aucuneParcelle": "Mbola tsy misy tany voatahiry.",
    "agri.derniereVisite": "Fijerena farany : {date}",
    "agri.alertesTitre": "Fampitandremana momba ny fambolena",
    "agri.alerteDate": "Daty : {date} | Loharano : {source}",
    "agri.typeSemis": "Fotoana tsara hamafazana",
    "agri.typeSecheresse": "Ahiahy momba ny haintany",
    "agri.typeCyclone": "Fampitandremana rivo-doza",
    "agri.typeMaladie": "Fanamarihana aretin'ny voly",

    "env.titre": "Tontolo iainana sy ny zavaboary",
    "env.sols": "Toetry ny tany sy karbaona",
    "env.eau": "Tahirin-drano",
    "env.vegetation": "Fahaveloman'ny zavamaniry (NDVI)",
    "env.foyers": "Aretina niseho tamin'ny faritra",
    "etat.titre": "Sehatry ny fanapahan-kevitra",
    "etat.carteRisques": "Sarintanin'ny loza mitatao",
    "etat.exportCsv": "Alao ny tatitra (CSV)",
    "etat.exportPdf": "Alao ny tatitra (PDF)",
    "etat.priorites": "Laharam-pahamehana amin'ny fanampiana",

    "reglages.titre": "Fikirana sy angona voatahiry",
    "reglages.langue": "Fiteny ampiasaina",
    "reglages.cache": "Tahiry ivelan'ny tambajotra",
    "reglages.viderCache": "Fafao ny tahiry ivelan'ny tambajotra",
    "reglages.fileAttente": "Sary sy antontan-kevitra miandry fandefasana",
    "reglages.suppressionTotale": "Fafao tanteraka ny angona rehetra ato amin'ny fitaovana",
    "reglages.notifications": "Fomba fandraisana fampitandremana",
    "reglages.notifPush": "Fampandrenesana amin'ny navigateur",
    "reglages.notifSms": "Hafatra fohy SMS",
    "reglages.notifWhatsapp": "Hafatra WhatsApp"
  }
};

/**
 * Traduction avec substitution de variables et repli vers le français, puis vers la clé.
 */
export function t(
  cle: string,
  langue: string,
  vars?: Record<string, string | number>
): string {
  const langKey = (langue as Langue) in textes ? (langue as Langue) : "fr";
  let template = textes[langKey]?.[cle] ?? textes.fr[cle] ?? cle;

  if (vars) {
    Object.entries(vars).forEach(([k, v]) => {
      template = template.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    });
  }

  return template;
}

/** Formate une date selon la locale de l'utilisateur */
export function formaterDate(dateIso: string | Date, langue: string): string {
  try {
    const d = typeof dateIso === "string" ? new Date(dateIso) : dateIso;
    const locale = langue === "en" ? "en-US" : "fr-FR";
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(d);
  } catch {
    return String(dateIso);
  }
}

/** Formate un nombre selon la locale */
export function formaterNombre(n: number, langue: string, decimals = 1): string {
  try {
    const locale = langue === "en" ? "en-US" : "fr-FR";
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: decimals,
    }).format(n);
  } catch {
    return n.toFixed(decimals);
  }
}
