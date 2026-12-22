import { useState } from "react";
import { useLangue } from "../lib/LanguageContext";
import { useAuth } from "../lib/AuthContext";
import { stockageNavigateur } from "../lib/cache";
import "../styles/Reglages.css";

export default function Reglages({ langue: propLangue, onChangerLangue }) {
  const { t, langue: ctxLangue, setLangue, langues } = useLangue();
  const { logout, user } = useAuth();
  const currentLang = propLangue || ctxLangue;

  const [activeTab, setActiveTab] = useState("settings"); // "settings" | "about"

  // Notification checkboxes from screenshot 1794681441004.jpg
  const [climateAlerts, setClimateAlerts] = useState(true);
  const [plantingReminders, setPlantingReminders] = useState(true);
  const [diseaseWarnings, setDiseaseWarnings] = useState(false);
  const [message, setMessage] = useState("");

  const handleLangueChange = (newLang) => {
    setLangue(newLang);
    if (onChangerLangue) onChangerLangue(newLang);
    setMessage("Langue mise à jour dans tout le système.");
    setTimeout(() => setMessage(""), 3000);
  };

  const handleSuppressionComplete = async () => {
    if (window.confirm("Supprimer l'intégralité des données en cache local et révoquer les consentements ?")) {
      try {
        if (typeof window !== "undefined" && window.localStorage) {
          window.localStorage.clear();
        }
        await stockageNavigateur.set("terralux_offline_queue", "[]");
        setMessage("Données locales effacées.");
        setTimeout(() => setMessage(""), 3000);
      } catch (err) {
        console.error("Erreur suppression :", err);
      }
    }
  };

  return (
    <div className="settings-page-container">
      {/* Tab Switcher */}
      <div className="settings-nav-tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          {t("settings.titre", currentLang)}
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === "about" ? "active" : ""}`}
          onClick={() => setActiveTab("about")}
        >
          {t("about.titre", currentLang)}
        </button>
      </div>

      {message && <div className="settings-alert-success">{message}</div>}

      {/* VIEW 1: SETTINGS (from screenshot 1794681441004.jpg) */}
      {activeTab === "settings" && (
        <div className="settings-content">
          <h1 className="settings-view-title">{t("settings.titre", currentLang)}</h1>

          {/* Card 1: LANGUAGE */}
          <div className="settings-card">
            <label htmlFor="settings-language-select" className="settings-card-label">
              {t("settings.langue", currentLang)}
            </label>
            <div className="select-wrapper">
              <select
                id="settings-language-select"
                value={currentLang}
                onChange={(e) => handleLangueChange(e.target.value)}
                className="settings-select"
              >
                {langues.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.flag} {l.native} ({l.label})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Card 2: NOTIFICATIONS */}
          <div className="settings-card">
            <span className="settings-card-label">{t("settings.notifications", currentLang)}</span>

            <div className="notifications-list">
              <label className="checkbox-row">
                <span className="checkbox-label-text">{t("settings.alertes_climat", currentLang)}</span>
                <input
                  type="checkbox"
                  checked={climateAlerts}
                  onChange={(e) => setClimateAlerts(e.target.checked)}
                  className="settings-checkbox"
                />
              </label>

              <label className="checkbox-row">
                <span className="checkbox-label-text">{t("settings.rappels_semis", currentLang)}</span>
                <input
                  type="checkbox"
                  checked={plantingReminders}
                  onChange={(e) => setPlantingReminders(e.target.checked)}
                  className="settings-checkbox"
                />
              </label>

              <label className="checkbox-row">
                <span className="checkbox-label-text">{t("settings.avertissements_maladies", currentLang)}</span>
                <input
                  type="checkbox"
                  checked={diseaseWarnings}
                  onChange={(e) => setDiseaseWarnings(e.target.checked)}
                  className="settings-checkbox"
                />
              </label>
            </div>
          </div>

          {/* Sign out button from screenshot */}
          <button
            type="button"
            className="btn-settings-signout"
            onClick={logout}
          >
            {t("settings.deconnexion", currentLang)}
          </button>

          {/* RGPD Purge Button */}
          <div style={{ marginTop: "1.5rem" }}>
            <button
              type="button"
              className="btn-settings-purge"
              onClick={handleSuppressionComplete}
            >
              Effacer toutes les données locales (RGPD)
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: ABOUT AND DATA (from screenshot 1794681446438.jpg) */}
      {activeTab === "about" && (
        <div className="about-content">
          <h1 className="settings-view-title">{t("about.titre", currentLang)}</h1>

          {/* Card 1: DATA SOURCES */}
          <div className="settings-card">
            <span className="settings-card-label">{t("about.sources", currentLang)}</span>
            <div className="data-sources-list">
              <div className="source-item-row">
                <span className="source-name">NASA Earth observations (MODIS / Landsat)</span>
                <span className="source-status used">{t("about.utilise", currentLang)}</span>
              </div>
              <div className="source-item-row">
                <span className="source-name">Local soil and crop information</span>
                <span className="source-status used">{t("about.utilise", currentLang)}</span>
              </div>
              <div className="source-item-row">
                <span className="source-name">Copernicus Sentinel-2 & ERA5 Climate Reanalysis</span>
                <span className="source-status used">{t("about.utilise", currentLang)}</span>
              </div>
            </div>
          </div>

          {/* Card 2: HOW SUGGESTIONS WORK */}
          <div className="settings-card">
            <span className="settings-card-label">{t("about.comment_marche", currentLang)}</span>
            <p className="about-card-text">
              L'application croise les relevés satellites décennaux, l'historique des aléas climatiques (sécheresses, cyclones), la composition physico-chimique du sol et le répertoire botanique des espèces endémiques pour calculer l'adéquation agronomique optimale.
            </p>
          </div>

          {/* Card 3: LIMITS */}
          <div className="settings-card">
            <span className="settings-card-label">{t("about.limites", currentLang)}</span>
            <p className="about-card-text">
              Les modèles prédictifs s'appuient sur des probabilités statistiques à l'échelle de la parcelle. Ils ne remplacent pas l'expertise directe d'un technicien agronome de terrain ni les analyses pédologiques approfondies en laboratoire.
            </p>
          </div>

          {/* Card 4: USE OF AI */}
          <div className="settings-card">
            <span className="settings-card-label">{t("about.ia", currentLang)}</span>
            <p className="about-card-text">
              L'IA générative et prédictive est utilisée pour la synthèse multicritère, la classification automatisée des photos foliaires et la projection dynamique des fenêtres de semis face aux dérèglements climatiques extrêmes.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
