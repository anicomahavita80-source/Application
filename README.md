# TerraLux AI - Frontend & Mobile (Développeur 4)

Application web progressive (PWA) d'aide à la décision agro-climatique pour zones à faible connectivité.

> **Objectif :** Permettre à un agriculteur ou un conseiller de choisir un lieu, prendre une photo de parcelle, et comprendre **quoi planter, pourquoi, avec quel niveau de confiance**, même avec une mauvaise connexion.

---

## 📋 Architecture & Découpage du Projet

Le code source est organisé selon l'architecture modulaire spécifiée dans le guide :

```
terralux-web/
├── public/                 # Manifeste PWA, icônes, mockServiceWorker
├── src/
│   ├── api/                # Contrat OpenAPI v0, types TypeScript et client HTTP
│   │   ├── openapi.json    # Contrat d'interface (Jalon C3)
│   │   ├── types.ts        # Types TypeScript dérivés de l'OpenAPI
│   │   └── client.ts       # Appels typés via fetch & gestion de secours
│   ├── components/         # Composants d'interface (accessibles WCAG)
│   │   ├── AppHeader.tsx   # En-tête, rôles, langues, simulateur et statut réseau
│   │   ├── CarteParcelle.tsx # Carte Leaflet avec correction icônes Vite
│   │   ├── LieuSelector.tsx  # Choix du lieu, GPS, saisie manuelle & presets
│   │   ├── ConsentModal.tsx  # Écran de consentement RGPD (GPS & Photo séparés)
│   │   ├── ChampPhoto.tsx    # Capture, conseils cadrage & compression canvas
│   │   ├── AnalyseEnCours.tsx# Indicateur clair avec possibilité d'annuler
│   │   ├── Resultat.tsx      # Recommandations honnêtes, sources & alertes
│   │   ├── FichePlante.tsx   # Fiche détaillée / statut validation expert
│   │   ├── FrisePasseFutur.tsx # Frise avec zone d'incertitude (intervalles)
│   │   ├── VueAgriculteur.tsx # Parcelles enregistrées, historique & alertes
│   │   ├── VueEnvironnement.tsx # Indicateurs sols, eau, NDVI & carbone
│   │   ├── VueEtat.tsx       # Carte des risques régionaux, résilience, exports CSV/PDF
│   │   └── Reglages.tsx      # Langues (FR/EN/MG), cache, file d'attente, RGPD
│   ├── hooks/              # Hooks React & TanStack Query
│   │   ├── useGeolocation.ts # Gestion fine de la position et des 3 échecs
│   │   ├── useRecommandations.ts # Mutation TanStack Query + fallback cache
│   │   ├── useParcelles.ts   # Persistance locale et suppression des données
│   │   ├── useAlertes.ts     # Flux d'alertes agricoles et météorologiques
│   │   └── useI18n.ts        # Internationalisation FR / EN / MG
│   ├── lib/                # Fonctions pures testées
│   │   ├── coordinates.ts  # Fonctions anti-inversion Leaflet vs GeoJSON
│   │   ├── network.ts      # appelApi avec timeout 15s et ErreurApi
│   │   ├── confidence.ts   # Niveaux de confiance (faible, moyenne, élevée)
│   │   ├── roles.ts        # peutVoir() et contrôle d'accès d'affichage
│   │   ├── cache.ts        # avecCache() et stratégie de persistance
│   │   ├── position.ts     # obtenirPosition() avec gestion des erreurs
│   │   └── i18n.ts         # Dictionnaire et formatage Intl
│   ├── mocks/              # Faux serveur MSW et jeux de démo
│   │   ├── data.ts         # Données réelles Europe (Luxembourg) & Madagascar
│   │   ├── handlers.ts     # Handlers MSW avec modes normal, dégradé, vide, erreur, lent
│   │   └── browser.ts      # Activation du Service Worker MSW
│   ├── photo/              # Traitement d'image et file d'attente
│   │   ├── compresser.ts   # nouvelleTaille & compression canvas sans EXIF
│   │   ├── envoi.ts        # XMLHttpRequest avec progression upload
│   │   └── outbox.ts       # File d'attente des photos hors-ligne avec reprise
│   ├── __tests__/          # 35 tests automatiques Vitest + Testing Library
│   ├── App.tsx             # Application principale et routage par onglets
│   └── index.css           # Thème responsive, accessible et contrasté
├── .env.example            # Gabarit des variables d'environnement (sans secret)
└── vite.config.ts          # Configuration Vite, Proxy '/v1' et plugin PWA
```

---

## 🚀 Mise en route rapide

```bash
# Se placer dans le répertoire frontend
cd terralux-web

# Installer les dépendances
npm install

# Démarrer en développement avec rechargement à chaud
npm run dev

# Lancer la suite de tests automatiques (35 tests)
npm test

# Vérifier la validité TypeScript stricte
npm run typecheck

# Compiler le bundle de production et la PWA (Service Worker Workbox)
npm run build
```

---

## 🌟 Récapitulatif des étapes implémentées (Étape 0 à Étape 11)

| Étape | Intitulé | Priorité | Réalisations clés |
|---|---|---|---|
| **0** | **Préparer l'environnement** | P1 | Vite React-TS, React 18, React-Leaflet, TanStack Query, Vitest, MSW, PWA. `.env` ignoré par git. |
| **1** | **Maquettes et parcours** | P1 | Conception de tous les écrans (lieu, consentement, photo, analyse, résultat, frise, parcelles, alertes, environnement, État, réglages). Gestion exhaustive des états : chargement, erreur, vide, hors-ligne, dégradé. |
| **2** | **Socle web & faux serveur** | P1 | Contrat OpenAPI v0 (`src/api/openapi.json`), types TypeScript stricts, `appelApi<T>` avec `delaiMs = 15000` et gestion des pannes réseau. Faux serveur MSW paramétrable (normal, dégradé, vide, erreur 500, lenteur 3,5s). |
| **3** | **Carte Leaflet** | P1 | Fonctions de conversion anti-inversion : `versLeaflet`, `versGeoJSONPoint`, `versGeoJSONPolygone`, `coordonneesValides`. Correction du bug des icônes Leaflet dans Vite. Hauteur explicite, attribution OpenStreetMap et avertissement sur zoom faible. Alternative d'accessibilité textuelle. |
| **4** | **Position et consentement** | P1 | `obtenirPosition()` avec gestion des 3 échecs (refus, délai, indisponible) et alerte précision > 1000m. Modale de consentement RGPD préalable : explications claires, cases non cochées par défaut, consentements position et photo séparés. |
| **5** | **Photo : capture & compression** | P1 | Conseils de cadrage visibles (hauteur de genou, sol/plantes visibles, **aucune personne**). Compression dans le canvas (max 1600 px, qualité 0.8) supprimant les métadonnées EXIF et GPS. Libération mémoire (`URL.revokeObjectURL`). Barre de progression d'envoi et possibilité de passer l'étape. |
| **6** | **Écran de résultats honnête** | P1 | Niveau de confiance affiché sous forme d'étiquette (**faible, moyenne, élevée**) sans faux pourcentages. Sources certifiées listées. Bandeau de résultat partiel (`degrade: true`). Mention « Fiche pas encore validée par un expert » si `non_valide`. Formulations prudentes pour les maladies avec orientation conseiller agricole. Aucun `dangerouslySetInnerHTML`. |
| **7** | **Vue agriculteur et alertes** | P2 | Rôles (`agriculteur`, `environnement`, `etat`) contrôlés via `peutVoir()`. Liste et détail des parcelles enregistrées. Flux d'alertes agricoles (semis, sécheresse, cyclone, maladie) avec date et source. Suppression par parcelle ou effacement total. |
| **8** | **Mobile Android & hors-ligne** | P2 | PWA installable avec manifeste et Service Worker Workbox. Cache des recommandations avec `avecCache()`. Bandeau « Hors-ligne : données du [date] ». File d'attente d'envois (outbox) conservant les photos prises sans réseau et reprise automatique à la reconnexion. |
| **9** | **Langues & accessibilité** | P2 | Support complet de 3 langues : **Français (FR)**, **English (EN)** et **Malagasy (MG)** avec vocabulaire agricole relu (Tantsaha, Toetrandro, Tanimbary, Lojy, Vary gasy...). Formats de dates et nombres avec `Intl`. Boutons tactiles larges (>= 44px), contrastes vérifiés et navigation clavier (focus visible). |
| **10** | **Qualité et tests** | P2 | 35 tests automatiques Vitest et Testing Library couvrant toutes les fonctions pures, les conversions géographiques, la compression, le cache, le réseau, l'i18n et tous les états du composant Resultat. |
| **11** | **Vues État, environnement & notifs** | P3 | Tableau de bord Environnement (pH, carbone stocké, humidité utile, NDVI, foyers de pathogènes). Tableau de bord État avec carte des risques régionaux, résilience, urgence d'intervention, boutons d'export CSV et PDF. Préférences de notifications (Push, SMS, WhatsApp) avec désinscription. |

---

## 🔒 Principes de protection et honnêteté

1. **Aucun secret dans le bundle frontend :** Aucune clé d'API privée n'est embarquée côté client.
2. **Protection de la vie privée :** Suppression systématique des métadonnées EXIF et GPS de toute photo de parcelle via le traitement HTML5 Canvas.
3. **Contrôle d'accès :** Ségrégation des vues par rôle dans l'interface et conformité au droit à l'oubli RGPD (bouton de purge totale sous Réglages).
4. **Honnêteté scientifique :** Les prévisions futures sont présentées sous forme d'intervalles d'incertitude (zones de dispersion) plutôt que de fausses courbes déterministes.
