import { useState } from "react";
import { useLangue } from "../lib/LanguageContext";
import { obtenirPosition } from "../lib/position";
import { compresserImage } from "../photo/compresser";
import "../styles/NewParcelModal.css";

function NewParcelModal({ isOpen, onClose, onAnalyze }) {
  const { t, langue } = useLangue();

  const [coords, setCoords] = useState({ lat: -18.8792, lon: 47.5079 });
  const [coordsLabel, setCoordsLabel] = useState("-18.8792, 47.5079");
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsMessage, setGpsMessage] = useState("");
  const [photoBlob, setPhotoBlob] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  if (!isOpen) return null;

  const handleUseLocation = async () => {
    setGpsLoading(true);
    setGpsMessage("");
    try {
      const res = await obtenirPosition();
      if (res.ok) {
        setCoords(res.position);
        setCoordsLabel(`${res.position.lat.toFixed(4)}, ${res.position.lon.toFixed(4)}`);
        setGpsMessage(`Position GPS acquise (±${res.precisionM || 15}m)`);
      } else {
        setGpsMessage(t(`position.${res.raison}`, langue) || "Position indisponible");
      }
    } catch {
      setGpsMessage("Erreur lors de la localisation");
    } finally {
      setGpsLoading(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const cleaned = await compresserImage(file);
      setPhotoBlob(cleaned);
      setPhotoPreview(URL.createObjectURL(cleaned));
    } catch {
      // Fallback
      setPhotoBlob(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      if (onAnalyze) {
        onAnalyze({
          coords,
          photo: photoBlob,
          label: coordsLabel,
        });
      }
      onClose();
    }, 1200);
  };

  return (
    <div className="parcel-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="parcel-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="parcel-close-btn"
          onClick={onClose}
          aria-label="Fermer"
        >
          ✕
        </button>

        {/* Header from screenshot */}
        <div className="parcel-modal-header">
          <div className="header-step-row">
            <h2 className="parcel-modal-title">{t("nouveau.titre", langue)}</h2>
            <span className="parcel-step-text">{t("nouveau.etape", langue)}</span>
          </div>

          <div className="parcel-step-bar">
            <div className="parcel-step-fill" style={{ width: "50%" }}></div>
          </div>
        </div>

        {/* Section 1: Location */}
        <div className="parcel-section-card">
          <h3 className="parcel-section-title">{t("nouveau.localisation", langue)}</h3>

          <div className="parcel-map-preview-box">
            <div className="map-pin-pulse">
              <span className="pulse-ring"></span>
              <span className="pulse-dot">📍</span>
            </div>
            <span className="map-coords-overlay">{coordsLabel}</span>
          </div>

          <button
            type="button"
            className="parcel-btn-green"
            onClick={handleUseLocation}
            disabled={gpsLoading}
          >
            {gpsLoading ? "Recherche satellite..." : t("nouveau.utiliser_position", langue)}
          </button>

          <div className="parcel-detected-row">
            <span className="detected-label">{t("nouveau.detectee", langue)}</span>
            <span className="detected-coords">[{coordsLabel}]</span>
          </div>

          {gpsMessage && <div className="parcel-gps-feedback">{gpsMessage}</div>}
        </div>

        {/* Section 2: Photo */}
        <div className="parcel-section-card">
          <h3 className="parcel-section-title">{t("nouveau.photo", langue)}</h3>

          <div className="parcel-photo-box">
            {photoPreview ? (
              <img src={photoPreview} alt="Aperçu de la parcelle" className="parcel-photo-img" />
            ) : (
              <div className="photo-empty-state">
                <span className="photo-camera-icon">📷</span>
                <span className="photo-empty-text">{t("nouveau.aucune_photo", langue)}</span>
              </div>
            )}
          </div>

          <label className="parcel-btn-outline" tabIndex={0}>
            {photoPreview ? "Changer la photo" : t("nouveau.prendre_photo", langue)}
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoUpload}
              style={{ display: "none" }}
            />
          </label>
        </div>

        <p className="parcel-footer-note">
          {t("nouveau.aide", langue)}
        </p>

        <button
          type="button"
          className="parcel-btn-green analyze-action"
          onClick={handleAnalyze}
          disabled={analyzing}
        >
          {analyzing ? "Analyse en cours..." : t("nouveau.analyser", langue)}
        </button>
      </div>
    </div>
  );
}

export default NewParcelModal;
