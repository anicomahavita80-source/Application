import { useState } from "react";
import { useLangue } from "../lib/LanguageContext";
import "../styles/HistoricalEvents.css";

export default function HistoricalEvents({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  const [activeFilter, setActiveFilter] = useState("all");

  const events = [
    {
      id: "evt-1",
      category: "drought",
      badge: "Drought",
      badgeColor: "#f59e0b",
      badgeBg: "rgba(245, 158, 11, 0.15)",
      year: "2022",
      effect: "Déficit pluviométrique sévère de -42% pendant la floraison. Impact modéré sur les parcelles de manioc mais chute de rendement sur les graminées."
    },
    {
      id: "evt-2",
      category: "cyclone",
      badge: "Cyclone",
      badgeColor: "#ef4444",
      badgeBg: "rgba(239, 68, 68, 0.15)",
      year: "2022",
      effect: "Passage du cyclone tropical intense Batsirai avec rafales à 165 km/h. Ruissellement superficiel et lessivage partiel de la couche arable."
    },
    {
      id: "evt-3",
      category: "rain",
      badge: "Heavy rain",
      badgeColor: "#38bdf8",
      badgeBg: "rgba(56, 189, 248, 0.15)",
      year: "2023",
      effect: "Épisode de pluies torrentielles de mousson (+180mm en 48h). Reconstitution rapide de la nappe phréatique sans engorgement persistant grâce au drainage naturel."
    }
  ];

  const filteredEvents = activeFilter === "all" 
    ? events 
    : events.filter(e => e.category === activeFilter);

  return (
    <div className="past-events-container">
      {/* Top Header & Filter Pills matching screenshot 1794681346902.jpg */}
      <div className="past-events-topbar">
        <h1 className="past-events-title">{t("passe.titre", currentLang)}</h1>

        <div className="past-events-filters">
          <button
            type="button"
            className={`filter-pill ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
          >
            {t("passe.filtre_tous", currentLang)}
          </button>
          <button
            type="button"
            className={`filter-pill ${activeFilter === "drought" ? "active" : ""}`}
            onClick={() => setActiveFilter("drought")}
          >
            {t("passe.filtre_secheresse", currentLang)}
          </button>
          <button
            type="button"
            className={`filter-pill ${activeFilter === "cyclone" ? "active" : ""}`}
            onClick={() => setActiveFilter("cyclone")}
          >
            {t("passe.filtre_cyclone", currentLang)}
          </button>
          <button
            type="button"
            className={`filter-pill ${activeFilter === "rain" ? "active" : ""}`}
            onClick={() => setActiveFilter("rain")}
          >
            {t("passe.filtre_inondation", currentLang)}
          </button>
        </div>
      </div>

      {/* Main Chart Card matching screenshot */}
      <div className="past-chart-card">
        <span className="past-chart-label">{t("passe.vegetation_temps", currentLang)}</span>

        <div className="past-chart-canvas">
          <svg viewBox="0 0 900 180" className="vegetation-wave-svg" preserveAspectRatio="none">
            <path
              d="M 10,60 C 180,60 220,135 340,135 C 460,135 520,65 650,65 C 780,65 820,130 890,95"
              fill="none"
              stroke="#2ee59d"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Subtle grid lines */}
            <line x1="10" y1="60" x2="890" y2="60" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />
            <line x1="10" y1="135" x2="890" y2="135" stroke="rgba(255,255,255,0.04)" strokeDasharray="4 4" />
          </svg>
        </div>
      </div>

      {/* 3 Event Cards matching screenshot */}
      <div className="past-cards-grid">
        {filteredEvents.map((evt) => (
          <div key={evt.id} className="event-detail-card">
            <div className="event-badge-pill" style={{ color: evt.badgeColor, background: evt.badgeBg, borderColor: evt.badgeColor }}>
              {evt.badge}
            </div>
            <h2 className="event-year">[{evt.year}]</h2>
            <p className="event-effect-text">{evt.effect}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
