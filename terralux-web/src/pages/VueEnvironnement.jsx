import { useState } from "react";
import { useLangue } from "../lib/LanguageContext";
import { MOCK_INDICATEURS_ETAT } from "../api/mockData";
import "../styles/VueEnvironnement.css";

export default function VueEnvironnement({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  const [exported, setExported] = useState(false);

  const handleExport = () => {
    setExported(true);
    setTimeout(() => {
      setExported(false);
      alert("Plan de reboisement exporté en format GeoJSON & PDF !");
    }, 1000);
  };

  return (
    <div className="reforestation-container">
      {/* Top Header from screenshot 1794681352477.jpg */}
      <div className="reforestation-topbar">
        <h1 className="reforestation-title">{t("reboisement.titre", currentLang)}</h1>
        <button
          type="button"
          className="btn-export-plan"
          onClick={handleExport}
        >
          {exported ? "Exportation..." : t("reboisement.exporter", currentLang)}
        </button>
      </div>

      {/* Main Grid from screenshot */}
      <div className="reforestation-grid">
        {/* Left Column: PRIORITY ZONES Map */}
        <div className="reforestation-map-card">
          <span className="card-section-label">{t("reboisement.zones_prioritaires", currentLang)}</span>

          <div className="priority-zones-visual">
            <svg viewBox="0 0 500 400" className="priority-zones-svg" preserveAspectRatio="none">
              {/* Outer boundary polygon */}
              <polygon
                points="110,60 380,40 450,200 370,340 160,370 70,250"
                fill="rgba(46, 229, 157, 0.08)"
                stroke="#2ee59d"
                strokeWidth="2.5"
              />
              {/* Zone 1: Drought (coral/red ring) */}
              <circle
                cx="190"
                cy="170"
                r="45"
                fill="rgba(239, 68, 68, 0.25)"
                stroke="#ef4444"
                strokeWidth="2"
              />
              {/* Zone 2: Cyclone (amber ring) */}
              <circle
                cx="310"
                cy="260"
                r="35"
                fill="rgba(245, 158, 11, 0.25)"
                stroke="#f59e0b"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        {/* Right Column: Zone Cards */}
        <div className="reforestation-cards-col">
          {/* ZONE 1 · DROUGHT */}
          <div className="reforest-detail-card">
            <span className="zone-label">{t("reboisement.zone1", currentLang)}</span>
            <h2 className="tree-species-title">Faidherbia albida (Acacia) & Adansonia (Baobab)</h2>
            <p className="tree-suitability-text">
              Espèces à enracinement pivotant profond atteignant les nappes phréatiques résiduelles. Fixatrices d'azote et perte foliaire en saison des pluies, réduisant la compétition lumineuse.
            </p>
          </div>

          {/* ZONE 2 · CYCLONE */}
          <div className="reforest-detail-card">
            <span className="zone-label">{t("reboisement.zone2", currentLang)}</span>
            <h2 className="tree-species-title">Casuarina equisetifolia (Filao) & Bambusa vulgaris</h2>
            <p className="tree-suitability-text">
              Ceinture brise-vent végétale atténuant jusqu'à 65% de l'énergie cinétique des rafales cycloniques et retenant efficacement les sols en pente contre le ravinement.
            </p>
          </div>

          {/* Check badge card */}
          <div className="reforest-check-card">
            <span className="check-text">{t("reboisement.espece_locale_seule", currentLang)}</span>
            <span className="check-status">{t("reboisement.verifie", currentLang)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
