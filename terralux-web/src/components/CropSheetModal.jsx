import { useState } from "react";
import { useLangue } from "../lib/LanguageContext";
import DiseaseModal from "./DiseaseModal";
import "../styles/CropSheetModal.css";

function CropSheetModal({ crop, parcelName = "Parcel A", onClose, onSave }) {
  const { t, langue } = useLangue();
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [saved, setSaved] = useState(false);

  if (!crop) return null;

  const handleSave = () => {
    setSaved(true);
    if (onSave) onSave(crop);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${crop.name || "Culture recommandée"} - TerraLux AI`,
        text: `Recommandation pour ${parcelName} : ${crop.name}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Lien copié dans le presse-papier !");
    }
  };

  return (
    <div className="crop-sheet-overlay" role="dialog" aria-modal="true">
      <div className="crop-sheet-container">
        {/* Top bar from screenshot */}
        <div className="crop-sheet-topbar">
          <button
            type="button"
            className="crop-back-btn"
            onClick={onClose}
          >
            ← {t("crop.retour", langue)}
          </button>

          <div className="crop-brand-logo">
            TerraLux <span className="crop-brand-ai">AI</span>
          </div>
        </div>

        {/* Main Content Layout from screenshot */}
        <div className="crop-sheet-content">
          {/* Left Column Card */}
          <div className="crop-left-card">
            <div className="crop-illustration-box">
              <svg className="crop-plant-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 85V45" stroke="#2ee59d" strokeWidth="4" strokeLinecap="round" />
                <path d="M50 55C40 45 30 50 25 35C40 30 48 42 50 55Z" stroke="#2ee59d" strokeWidth="3" fill="rgba(46, 229, 157, 0.15)" strokeLinejoin="round" />
                <path d="M50 45C60 35 70 40 75 25C60 20 52 32 50 45Z" stroke="#2ee59d" strokeWidth="3" fill="rgba(46, 229, 157, 0.15)" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="crop-left-info">
              <span className="crop-section-label">{t("crop.recommande", langue)}</span>
              <h1 className="crop-title">{crop.name || "Manioc résistant (Cassava)"}</h1>

              <div className="crop-badges-row">
                <span className="crop-badge green-outline">
                  {t("crop.indigene", langue)} {crop.country || "Madagascar"}
                </span>
                <span className="crop-badge gray-outline">
                  {t("crop.type", langue)}: {crop.type || "Tubercules / Racines"}
                </span>
              </div>
            </div>

            <div className="crop-action-buttons">
              <button
                type="button"
                className="crop-btn-save"
                onClick={handleSave}
              >
                {saved ? "✓ Enregistré !" : t("crop.sauvegarder", langue)}
              </button>

              <button
                type="button"
                className="crop-btn-share"
                onClick={handleShare}
              >
                {t("crop.partager", langue)}
              </button>
            </div>
          </div>

          {/* Right Grid of Cards */}
          <div className="crop-right-grid">
            {/* 1. WHY PLANT IT */}
            <div className="crop-detail-card">
              <h2 className="detail-card-title">{t("crop.pourquoi", langue)}</h2>
              <p className="detail-card-text">
                {crop.why || "Excellente résilience face au déficit hydrique saisonnier. Son système racinaire profond stabilise les sols sableux-argileux et s'adapte parfaitement aux prévisions d'alternance sécheresse/cyclone."}
              </p>
            </div>

            {/* 2. NUTRIENTS IT USES */}
            <div className="crop-detail-card">
              <h2 className="detail-card-title">{t("crop.nutriments", langue)}</h2>
              <p className="detail-card-text">
                {crop.nutrients || "Mobilise modérément le phosphore (P) et le potassium (K). Restitue une biomasse foliaire riche en matière organique lors de la récolte, améliorant la structure microbiologique du sol."}
              </p>
            </div>

            {/* 3. PREFERRED ENVIRONMENT */}
            <div className="crop-detail-card">
              <h2 className="detail-card-title">{t("crop.environnement", langue)}</h2>
              
              <div className="env-metric-item">
                <div className="env-metric-header">
                  <span>{t("crop.besoin_eau", langue)}</span>
                  <span className="metric-level">{crop.waterNeedLevel || "Faible à Moyen"}</span>
                </div>
                <div className="crop-progress-bar">
                  <div className="crop-progress-fill" style={{ width: `${crop.waterPct || 55}%` }}></div>
                </div>
              </div>

              <div className="env-metric-item" style={{ marginTop: "1rem" }}>
                <div className="env-metric-header">
                  <span>{t("crop.exposition_soleil", langue)}</span>
                  <span className="metric-level">{crop.sunLevel || "Élevée (Plein soleil)"}</span>
                </div>
                <div className="crop-progress-bar">
                  <div className="crop-progress-fill" style={{ width: `${crop.sunPct || 85}%` }}></div>
                </div>
              </div>
            </div>

            {/* 4. DISEASE WATCH */}
            <div className="crop-detail-card">
              <h2 className="detail-card-title">{t("crop.surveillance_maladies", langue)}</h2>
              
              <div className="disease-watch-list">
                <div
                  className="disease-watch-row"
                  onClick={() => setSelectedDisease({
                    name: "Mosaïque africaine du manioc (CMD)",
                    status: "Watch",
                    affects: crop.name || "Manioc",
                    signs: "Marbrures jaunes en mosaïque sur les jeunes feuilles, déformation du limbe et rabougrissement des tiges.",
                    whyRisk: "Hygrométrie post-cyclonique élevée (>80%) stimulant la prolifération de la mouche blanche (Bemisia tabaci).",
                    whatToDo: "Utiliser exclusivement des boutures saines certifiées, arracher et éliminer immédiatement tout plant touché."
                  })}
                >
                  <span className="disease-name">Mosaïque du manioc (CMD)</span>
                  <span className="disease-status watch">{t("app.surveiller", langue)}</span>
                </div>

                <div
                  className="disease-watch-row"
                  onClick={() => setSelectedDisease({
                    name: "Pourriture racinaire bactérienne",
                    status: "Low",
                    affects: crop.name || "Manioc",
                    signs: "Ramollissement et brunissement des tubercules avec odeur caractéristique d'oxydation.",
                    whyRisk: "Drainage adéquat sur la parcelle A réduisant drastiquement l'accumulation d'eau stagnante.",
                    whatToDo: "Maintenir des billons bien drainés et respecter une rotation minimale de deux saisons."
                  })}
                >
                  <span className="disease-name">Pourriture bactérienne</span>
                  <span className="disease-status low">{t("app.faible", langue)}</span>
                </div>
              </div>
            </div>

            {/* 5. CROP HISTORY ON THIS PARCEL (full width in grid) */}
            <div className="crop-detail-card full-width">
              <h2 className="detail-card-title">{t("crop.historique_cultures", langue)}</h2>
              
              <div className="crop-history-badges">
                <div className="history-pill past">
                  <span className="history-year">2021</span> · <span className="history-crop">Maïs local</span>
                </div>
                <div className="history-pill past">
                  <span className="history-year">2022</span> · <span className="history-crop">Légumineuses (Niébé)</span>
                </div>
                <div className="history-pill next">
                  <span className="history-next-label">{t("crop.suivant", langue)}</span> · <span className="history-crop">{crop.name || "Manioc résistant"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedDisease && (
        <DiseaseModal
          disease={selectedDisease}
          onClose={() => setSelectedDisease(null)}
        />
      )}
    </div>
  );
}

export default CropSheetModal;
