import { useLangue } from "../lib/LanguageContext";
import "../styles/DiseaseModal.css";

function DiseaseModal({ disease, onClose }) {
  const { t, langue } = useLangue();

  if (!disease) return null;

  return (
    <div className="disease-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="disease-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="disease-close-btn"
          onClick={onClose}
          aria-label="Fermer"
        >
          ✕
        </button>

        <div className="disease-header">
          <h2 className="disease-title">{disease.name || "[Disease name]"}</h2>
          <div className="disease-badges">
            <span className={`badge-severity ${disease.status === 'Watch' || disease.status === 'surveiller' ? 'watch' : 'low'}`}>
              {disease.status || t("app.surveiller", langue)}
            </span>
            <span className="badge-affects">
              {t("maladie.touche", langue)} {disease.affects || "[plant]"}
            </span>
          </div>
        </div>

        <div className="disease-cards-container">
          <div className="disease-card">
            <h3 className="disease-card-label">{t("maladie.signes", langue)}</h3>
            <p className="disease-card-text">
              {disease.signs || "[Visible symptoms on leaves, stems or roots: chlorotic spots, yellow mosaic patterns and stunted root development.]"}
            </p>
          </div>

          <div className="disease-card">
            <h3 className="disease-card-label">{t("maladie.pourquoi_risque", langue)}</h3>
            <p className="disease-card-text">
              {disease.whyRisk || "[Link to humidity, temperature and recent events: post-cyclonic humidity and temperature conditions favor vector activity.]"}
            </p>
          </div>

          <div className="disease-card">
            <h3 className="disease-card-label">{t("maladie.que_faire", langue)}</h3>
            <p className="disease-card-text">
              {disease.whatToDo || "[Prevention and treatment steps adapted to local practice: use certified clean cuttings, monitor insect vectors and remove infected plants early.]"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiseaseModal;
