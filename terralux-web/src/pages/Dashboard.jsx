import { useState } from "react";
import { useLangue } from "../lib/LanguageContext";
import { useAuth } from "../lib/AuthContext";
import CropSheetModal from "../components/CropSheetModal";
import DiseaseModal from "../components/DiseaseModal";
import NewParcelModal from "../components/NewParcelModal";
import "../styles/Dashboard.css";

function Dashboard({ onNavigate, langue: propLangue, role: propRole }) {
  const { t, langue: ctxLangue } = useLangue();
  const { user, openAuthModal } = useAuth();
  const currentLang = propLangue || ctxLangue;

  // Active layer filter pill from screenshot (Vegetation, Rainfall, Soil moisture, Temperature)
  const [activeLayer, setActiveLayer] = useState("vegetation");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCropSheetOpen, setIsCropSheetOpen] = useState(false);
  const [isNewParcelOpen, setIsNewParcelOpen] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState(null);

  // Active parcel data
  const [activeParcel, setActiveParcel] = useState({
    id: "parcel-a",
    name: "Parcel A",
    lat: -18.8792,
    lon: 47.5079,
    country: "Madagascar",
    crop: {
      name: "Manioc résistant (Cassava)",
      type: "Tubercules / Racines",
      country: "Madagascar",
      waterFit: "Good",
      waterPct: 88,
      soilHealthGain: "Good",
      soilHealthPct: 82,
      climateRisk: "Medium",
      climateRiskPct: 45,
      why: "Forte tolérance au déficit hydrique saisonnier, système racinaire profond améliorant la rétention du sol et régénérant les parcelles dégradées.",
      nutrients: "Mobilise modérément N-P-K, restitue une biomasse foliaire riche en matière organique.",
      waterNeedLevel: "Faible à Moyen",
      sunLevel: "Élevée (Plein soleil)",
      waterPctBar: 55,
      sunPctBar: 85,
    },
    soil: {
      organicMatter: "3.8%",
      nutrients: "N · P · K Optimum",
      type: "Sableux-argileux",
    },
    outlook: {
      expected: "normal",
      trend: "stable",
    },
    pastEvents: [
      { type: "drought", name: "Saison sèche", year: "2022", color: "#f59e0b" },
      { type: "cyclone", name: "Cyclone Batsirai", year: "2022", color: "#ef4444" },
      { type: "rain", name: "Fortes pluies", year: "2023", color: "#38bdf8" },
    ],
    diseases: [
      {
        name: "Mosaïque du manioc (CMD)",
        status: "Watch",
        affects: "Manioc",
        signs: "Marbrures jaunes en mosaïque sur les jeunes feuilles, déformation du limbe et rabougrissement des tiges.",
        whyRisk: "Hygrométrie post-cyclonique élevée (>80%) stimulant la prolifération de la mouche blanche (Bemisia tabaci).",
        whatToDo: "Utiliser exclusivement des boutures saines certifiées, arracher et éliminer immédiatement tout plant touché."
      },
      {
        name: "Chenille légionnaire",
        status: "Low",
        affects: "Graminées & Maïs",
        signs: "Trous réguliers sur feuilles centrales et sciure brune au cœur du verticille.",
        whyRisk: "Période de sécheresse passée ayant réduit les prédateurs naturels.",
        whatToDo: "Surveillance bi-hebdomadaire et application d'extraits de neem locaux si seuil dépassé."
      }
    ]
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    if (searchQuery.toLowerCase().includes("lux")) {
      setActiveParcel({
        id: "parcel-b",
        name: "Parcel B (Bettembourg)",
        lat: 49.518,
        lon: 6.102,
        country: "Luxembourg",
        crop: {
          name: "Luzerne pérenne (Alfalfa)",
          type: "Légumineuse fourragère",
          country: "Luxembourg",
          waterFit: "Good",
          waterPct: 80,
          soilHealthGain: "Good",
          soilHealthPct: 90,
          climateRisk: "Low",
          climateRiskPct: 25,
          why: "Fixation symbiotique de l'azote atmosphérique et résistance élevée aux étés plus chauds.",
          nutrients: "Enrichit le sol en azote organique (N), réduit le besoin d'engrais chimiques.",
          waterNeedLevel: "Moyen",
          sunLevel: "Tempéré",
        },
        soil: {
          organicMatter: "4.2%",
          nutrients: "N · P · K Équilibré",
          type: "Limon argileux",
        },
        outlook: {
          expected: "wet",
          trend: "humide",
        },
        pastEvents: [
          { type: "drought", name: "Sécheresse estivale", year: "2022", color: "#f59e0b" },
          { type: "rain", name: "Crue de l'Alzette", year: "2021", color: "#38bdf8" },
        ],
        diseases: [
          {
            name: "Anthracnose de la luzerne",
            status: "Low",
            affects: "Luzerne",
            signs: "Lésions nécrotiques en losange sur tiges.",
            whyRisk: "Humidité printanière modérée.",
            whatToDo: "Sélection de semences certifiées résistantes."
          }
        ]
      });
    } else {
      // Default / current
      setActiveParcel((prev) => ({
        ...prev,
        name: `Parcelle (${searchQuery})`,
      }));
    }
  };

  const handleDropPin = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setActiveParcel((prev) => ({
            ...prev,
            lat: Number(pos.coords.latitude.toFixed(4)),
            lon: Number(pos.coords.longitude.toFixed(4)),
          }));
        },
        () => {
          alert("Position par défaut conservée.");
        }
      );
    }
  };

  return (
    <div className="dark-dashboard">
      {/* Top Controls Bar from screenshot */}
      <div className="dashboard-topbar">
        {/* Left: Search Bar with Pin/Target Icon */}
        <div className="search-and-layers">
          <form onSubmit={handleSearchSubmit} className="search-form">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder={t("app.recherche", currentLang)}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button
              type="button"
              className="btn-drop-pin"
              onClick={handleDropPin}
              title="Localiser ou placer un repère"
            >
              ⌖
            </button>
          </form>

          {/* Layer Filter Pills from screenshot */}
          <div className="layer-pills-row">
            <button
              type="button"
              className={`pill-btn ${activeLayer === "vegetation" ? "active" : ""}`}
              onClick={() => setActiveLayer("vegetation")}
            >
              {t("app.couche_vegetation", currentLang)}
            </button>
            <button
              type="button"
              className={`pill-btn ${activeLayer === "rainfall" ? "active" : ""}`}
              onClick={() => setActiveLayer("rainfall")}
            >
              {t("app.couche_pluie", currentLang)}
            </button>
            <button
              type="button"
              className={`pill-btn ${activeLayer === "soil" ? "active" : ""}`}
              onClick={() => setActiveLayer("soil")}
            >
              {t("app.couche_humidite", currentLang)}
            </button>
            <button
              type="button"
              className={`pill-btn ${activeLayer === "temp" ? "active" : ""}`}
              onClick={() => setActiveLayer("temp")}
            >
              {t("app.couche_temperature", currentLang)}
            </button>
          </div>
        </div>

        {/* Right: Quick Action Buttons */}
        <div className="dashboard-header-cta">
          <button
            type="button"
            className="btn-action-primary"
            onClick={() => setIsNewParcelOpen(true)}
          >
            + {t("nouveau.titre", currentLang)}
          </button>
          {!user?.isAuthenticated && (
            <button
              type="button"
              className="btn-action-login"
              onClick={() => openAuthModal("login")}
            >
              {t("app.connexion", currentLang)}
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: Interactive Map Observation Canvas & Right Recommended Card */}
      <div className="dashboard-main-grid">
        {/* Left Column: Observation Map Canvas */}
        <div className="map-observation-container">
          <div className={`map-canvas-visual layer-${activeLayer}`}>
            {/* Top Info Overlay */}
            <div className="map-layer-indicator">
              <span className="layer-dot">●</span>
              <span className="layer-name">
                {activeLayer === "vegetation" && `${t("app.couche_vegetation", currentLang)} (NDVI : 0.68 - Sain)`}
                {activeLayer === "rainfall" && `${t("app.couche_pluie", currentLang)} (Radar météo : 42mm/mois)`}
                {activeLayer === "soil" && `${t("app.couche_humidite", currentLang)} (Volumétrique : 31%)`}
                {activeLayer === "temp" && `${t("app.couche_temperature", currentLang)} (Moyenne : 24.5°C)`}
              </span>
            </div>

            {/* Interactive Polygon Parcel Shape */}
            <svg className="parcel-polygon-svg" viewBox="0 0 600 360" preserveAspectRatio="none">
              <defs>
                <linearGradient id="polyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2ee59d" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.08" />
                </linearGradient>
              </defs>
              <polygon
                points="120,80 380,50 490,190 320,310 90,260"
                fill="url(#polyGrad)"
                stroke="#2ee59d"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                className="animated-polygon"
              />
              {/* Internal Risk zones */}
              <circle cx="240" cy="160" r="38" fill="rgba(239, 68, 68, 0.25)" stroke="#ef4444" strokeWidth="1.5" />
              <circle cx="370" cy="210" r="28" fill="rgba(245, 158, 11, 0.25)" stroke="#f59e0b" strokeWidth="1.5" />
            </svg>

            {/* Interactive Pin Marker on Parcel */}
            <div className="parcel-pin-marker" style={{ left: "45%", top: "42%" }}>
              <div className="pin-pulse-glow"></div>
              <div className="pin-icon-element">📍</div>
              <div className="pin-tooltip">
                <strong>{activeParcel.name}</strong>
                <span>{activeParcel.lat}, {activeParcel.lon}</span>
              </div>
            </div>

            {/* Center Bottom NASA Citation from screenshot */}
            <div className="nasa-attribution-badge">
              {t("app.source_nasa", currentLang)}
            </div>
          </div>
        </div>

        {/* Right Column: Recommendation Card from screenshot */}
        <div className="recommendation-card-panel">
          <div className="recom-card-header">
            <span className="recom-label">
              {t("app.recommande_pour", currentLang)}
            </span>
            <span className="badge-best-match">
              {t("app.meilleur_choix", currentLang)}
            </span>
          </div>

          <h2 className="recom-crop-name">{activeParcel.crop.name}</h2>

          <p className="recom-why-text">
            <strong>Pourquoi :</strong> {activeParcel.crop.why}
          </p>

          <div className="recom-metrics-list">
            {/* Water Fit */}
            <div className="recom-metric-row">
              <span className="metric-label">{t("app.eau_adaptee", currentLang)}</span>
              <span className="metric-value good">{t("app.bon", currentLang)}</span>
            </div>
            <div className="recom-progress-track">
              <div className="recom-progress-bar good" style={{ width: `${activeParcel.crop.waterPct}%` }}></div>
            </div>

            {/* Soil Health Gain */}
            <div className="recom-metric-row">
              <span className="metric-label">{t("app.gain_sante_sol", currentLang)}</span>
              <span className="metric-value good">{t("app.bon", currentLang)}</span>
            </div>
            <div className="recom-progress-track">
              <div className="recom-progress-bar good" style={{ width: `${activeParcel.crop.soilHealthPct}%` }}></div>
            </div>

            {/* Climate Risk */}
            <div className="recom-metric-row">
              <span className="metric-label">{t("app.risque_climatique", currentLang)}</span>
              <span className="metric-value medium">{t("app.moyen", currentLang)}</span>
            </div>
            <div className="recom-progress-track">
              <div className="recom-progress-bar medium" style={{ width: `${activeParcel.crop.climateRiskPct}%` }}></div>
            </div>
          </div>

          <p className="recom-country-restriction">
            {t("app.cultures_locales_seules", currentLang)}
          </p>

          <button
            type="button"
            className="btn-open-crop-sheet"
            onClick={() => setIsCropSheetOpen(true)}
          >
            {t("app.ouvrir_fiche_culture", currentLang)}
          </button>
        </div>
      </div>

      {/* Bottom Row of 5 Cards from screenshot */}
      <div className="dashboard-bottom-cards-row">
        {/* Card 1: SELECTED PARCEL */}
        <div className="dash-card">
          <span className="dash-card-label">{t("app.parcelle_selectionnee", currentLang)}</span>
          <h3 className="dash-card-title">{activeParcel.name}</h3>
          <p className="dash-card-subtitle">
            [{activeParcel.lat}, {activeParcel.lon}] · {activeParcel.country}
          </p>
        </div>

        {/* Card 2: PAST EVENTS HERE */}
        <div
          className="dash-card clickable"
          onClick={() => onNavigate && onNavigate("HistoricalEvents")}
          title="Voir l'historique complet"
        >
          <span className="dash-card-label">{t("app.evenements_passes", currentLang)}</span>
          <div className="events-dots-list">
            {activeParcel.pastEvents.map((evt, idx) => (
              <div key={idx} className="event-dot-item">
                <span className="event-bullet" style={{ color: evt.color }}>●</span>
                <span className="event-text">{evt.name} · {evt.year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: NEXT-SEASON OUTLOOK */}
        <div
          className="dash-card clickable"
          onClick={() => onNavigate && onNavigate("WeatherClimate")}
          title="Voir les prévisions météo"
        >
          <span className="dash-card-label">{t("app.prevision_saison", currentLang)}</span>
          {/* Smooth dynamic wave SVG */}
          <div className="outlook-chart-box">
            <svg viewBox="0 0 160 45" className="outlook-svg-curve">
              <path
                d="M 5,28 Q 40,5 80,24 T 155,18"
                fill="none"
                stroke="#2ee59d"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="outlook-expected-label">
            {t("app.attendu", currentLang)}: {t(`app.${activeParcel.outlook.expected}`, currentLang)}
          </span>
        </div>

        {/* Card 4: SOIL */}
        <div
          className="dash-card clickable"
          onClick={() => onNavigate && onNavigate("SoilHealth")}
          title="Voir la santé des sols"
        >
          <span className="dash-card-label">{t("app.sol", currentLang)}</span>
          <div className="soil-metrics-compact">
            <div className="soil-row">
              <span className="soil-k">{t("app.matiere_organique", currentLang)}</span>
              <span className="soil-v">{activeParcel.soil.organicMatter}</span>
            </div>
            <div className="soil-row">
              <span className="soil-k">{t("app.nutriments", currentLang)}</span>
              <span className="soil-v">{activeParcel.soil.nutrients}</span>
            </div>
            <div className="soil-row">
              <span className="soil-k">{t("app.type_sol", currentLang)}</span>
              <span className="soil-v">{activeParcel.soil.type}</span>
            </div>
          </div>
        </div>

        {/* Card 5: PLANT HEALTH WATCH */}
        <div className="dash-card">
          <span className="dash-card-label">{t("app.sante_plantes", currentLang)}</span>
          <div className="health-watch-list">
            {activeParcel.diseases.map((dis, idx) => (
              <div
                key={idx}
                className="health-watch-item"
                onClick={() => setSelectedDisease(dis)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => e.key === "Enter" && setSelectedDisease(dis)}
              >
                <span className="health-disease-name">{dis.name}</span>
                <span className={`health-status-badge ${dis.status.toLowerCase()}`}>
                  {dis.status === "Watch" ? t("app.surveiller", currentLang) : t("app.faible", currentLang)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Crop Sheet Modal from screenshot */}
      {isCropSheetOpen && (
        <CropSheetModal
          crop={activeParcel.crop}
          parcelName={activeParcel.name}
          onClose={() => setIsCropSheetOpen(false)}
        />
      )}

      {/* New Parcel Flow Modal from screenshot */}
      {isNewParcelOpen && (
        <NewParcelModal
          isOpen={isNewParcelOpen}
          onClose={() => setIsNewParcelOpen(false)}
          onAnalyze={(data) => {
            setActiveParcel((prev) => ({
              ...prev,
              name: "Nouvelle Parcelle",
              lat: data.coords.lat,
              lon: data.coords.lon,
            }));
            setIsCropSheetOpen(true);
          }}
        />
      )}

      {/* Disease Detail Modal from screenshot */}
      {selectedDisease && (
        <DiseaseModal
          disease={selectedDisease}
          onClose={() => setSelectedDisease(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
