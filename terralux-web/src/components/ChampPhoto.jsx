import { useState, useEffect } from "react";
import { compresserImage } from "../photo/compresser";
import { t } from "../lib/i18n";

export default function ChampPhoto({ onPhoto, onRecommencer, langue = "fr", progresEnvoi = null }) {
  const [message, setMessage] = useState("");
  const [apercuUrl, setApercuUrl] = useState(null);
  const [tailleKo, setTailleKo] = useState(null);
  const [enCompression, setEnCompression] = useState(false);

  // Libérer l'URL de l'objet pour éviter les fuites de mémoire
  useEffect(() => {
    return () => {
      if (apercuUrl) {
        URL.revokeObjectURL(apercuUrl);
      }
    };
  }, [apercuUrl]);

  async function choisi(e) {
    const fichier = e.target.files?.[0];
    if (!fichier) return;

    setEnCompression(true);
    setMessage("");

    try {
      const blobCompresse = await compresserImage(fichier);
      setTailleKo(Math.round(blobCompresse.size / 1024));

      if (apercuUrl) {
        URL.revokeObjectURL(apercuUrl);
      }
      const nouvelleUrl = URL.createObjectURL(blobCompresse);
      setApercuUrl(nouvelleUrl);

      onPhoto(blobCompresse);
    } catch (err) {
      console.error("Erreur compression image :", err);
      setMessage("Photo illisible. Essayez une autre photo.");
    } finally {
      setEnCompression(false);
    }
  }

  function handleRecommencer() {
    if (apercuUrl) {
      URL.revokeObjectURL(apercuUrl);
      setApercuUrl(null);
    }
    setTailleKo(null);
    setMessage("");
    if (onRecommencer) onRecommencer();
  }

  return (
    <div className="champ-photo-composant" style={{ background: "#f8fafc", padding: "1.25rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
      <h3 style={{ margin: "0 0 0.5rem 0", color: "#1e293b", fontSize: "1.1rem" }}>
        📷 {t("photo.titre", langue)}
      </h3>

      {/* Guide de cadrage et bonnes pratiques */}
      <div 
        style={{
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          color: "#166534",
          padding: "0.75rem",
          borderRadius: "6px",
          fontSize: "0.875rem",
          marginBottom: "1rem"
        }}
      >
        <strong>Conseils pour l'IA :</strong> {t("photo.conseils", langue)}
      </div>

      {!apercuUrl ? (
        <div>
          <label 
            htmlFor="input-photo-terrain"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              background: "#16a34a",
              color: "white",
              padding: "0.75rem 1.25rem",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 600,
              minHeight: "48px" // Zone tactile >= 44px
            }}
          >
            <span>📸</span>
            {enCompression ? "Traitement de l'image..." : t("photo.choisir", langue)}
          </label>
          <input 
            id="input-photo-terrain"
            type="file" 
            accept="image/*" 
            capture="environment" 
            onChange={choisi} 
            style={{ display: "none" }}
            disabled={enCompression}
          />
        </div>
      ) : (
        <div className="apercu-container" style={{ marginTop: "0.5rem" }}>
          <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start", flexWrap: "wrap" }}>
            <img 
              src={apercuUrl} 
              alt="Aperçu de la parcelle agricole capturée" 
              style={{ width: "200px", height: "150px", objectFit: "cover", borderRadius: "6px", border: "1px solid #cbd5e1" }}
            />
            <div style={{ flex: 1 }}>
              <p style={{ margin: "0 0 0.5rem 0", fontSize: "0.9rem", color: "#334155" }}>
                ✓ {t("photo.succes", langue)}
              </p>
              {tailleKo !== null && (
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.85rem", color: "#64748b" }}>
                  Poids optimisé : <strong>{tailleKo} Ko</strong> (conforme &lt; 1 Mo, EXIF supprimé).
                </p>
              )}

              <button
                type="button"
                onClick={handleRecommencer}
                style={{
                  background: "#f1f5f9",
                  border: "1px solid #cbd5e1",
                  color: "#475569",
                  padding: "0.5rem 0.9rem",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "0.875rem",
                  minHeight: "44px"
                }}
              >
                🔄 {t("photo.recommencer", langue)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Progression de l'envoi en direct */}
      {progresEnvoi !== null && (
        <div style={{ marginTop: "1rem" }} role="status">
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "0.25rem" }}>
            <span>{t("photo.envoi_cours", langue)}</span>
            <span>{progresEnvoi}%</span>
          </div>
          <div style={{ height: "8px", background: "#e2e8f0", borderRadius: "4px", overflow: "hidden" }}>
            <div 
              style={{ 
                height: "100%", 
                width: `${progresEnvoi}%`, 
                background: "#16a34a", 
                transition: "width 0.2s ease" 
              }} 
            />
          </div>
        </div>
      )}

      {message && (
        <p role="alert" style={{ color: "#dc2626", marginTop: "0.5rem", fontSize: "0.875rem" }}>
          ⚠️ {message}
        </p>
      )}
    </div>
  );
}
