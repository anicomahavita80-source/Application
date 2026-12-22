import { useLangue } from "../lib/LanguageContext";
import "../styles/WeatherClimate.css";

export default function WeatherClimate({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  return (
    <div className="forecast-container">
      <h1 className="forecast-title">{t("prevision.titre", currentLang)}</h1>

      {/* RAINFALL OUTLOOK · NEXT SEASONS Chart Card from screenshot 1794681360008.jpg */}
      <div className="forecast-chart-card">
        <span className="forecast-chart-label">{t("prevision.pluie_titre", currentLang)}</span>

        <div className="forecast-chart-canvas">
          <svg viewBox="0 0 900 160" className="rainfall-wave-svg" preserveAspectRatio="none">
            {/* Historical solid line */}
            <path
              d="M 10,110 C 150,90 280,30 440,45"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Predicted dashed line */}
            <path
              d="M 440,45 C 550,55 620,115 720,110 C 800,105 840,75 890,60"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            {/* Split point marker */}
            <circle cx="440" cy="45" r="5" fill="#38bdf8" />
            <text x="445" y="32" fill="#94a3b8" fontSize="12">Aujourd'hui</text>
          </svg>
        </div>
      </div>

      {/* 3 Metrics Cards from screenshot */}
      <div className="forecast-metrics-grid">
        <div className="forecast-metric-card">
          <span className="metric-header-label">{t("prevision.pluviometrie", currentLang)}</span>
          <h2 className="metric-big-val">{t("app.normal", currentLang)}</h2>
        </div>

        <div className="forecast-metric-card">
          <span className="metric-header-label">{t("prevision.temperature", currentLang)}</span>
          <h2 className="metric-big-val">{t("app.normal", currentLang)}</h2>
        </div>

        <div className="forecast-metric-card">
          <span className="metric-header-label">{t("prevision.risque_extreme", currentLang)}</span>
          <h2 className="metric-big-val warning">{t("app.moyen", currentLang)}</h2>
        </div>
      </div>

      {/* Suggestions for next season from screenshot */}
      <div className="forecast-suggestions-card">
        <h3 className="suggestions-header-label">{t("prevision.suggestions", currentLang)}</h3>

        <div className="suggestion-row">
          <span className="suggestion-action">
            {t("prevision.planter", currentLang)} : <strong>Manioc résistant (Cassava)</strong>
          </span>
          <span className="suggestion-status recommended">{t("prevision.recommande", currentLang)}</span>
        </div>

        <div className="suggestion-row">
          <span className="suggestion-action">
            {t("prevision.planter_arbres", currentLang)} : <strong>Acacia albida & Moringa oleifera</strong>
          </span>
          <span className="suggestion-status advised">{t("prevision.conseille", currentLang)}</span>
        </div>
      </div>
    </div>
  );
}
