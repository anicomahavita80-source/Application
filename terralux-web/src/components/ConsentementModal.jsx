import { useState } from "react";
import { t } from "../lib/i18n";

export default function ConsentementModal({ isOpen, onValider, onRefuser, langue = "fr" }) {
  // Règle RGPD stricte : cases non cochées par défaut
  const [consentPosition, setConsentPosition] = useState(false);
  const [consentPhoto, setConsentPhoto] = useState(false);

  if (!isOpen) return null;

  const handleValider = () => {
    onValider({
      consentPosition,
      consentPhoto,
      date: new Date().toISOString(),
      versionTexte: "v1.0-2026-11",
    });
  };

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        padding: "1rem"
      }}
    >
      <div 
        style={{
          background: "#ffffff",
          borderRadius: "10px",
          maxWidth: "520px",
          width: "100%",
          padding: "1.5rem",
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)"
        }}
      >
        <h2 id="consent-title" style={{ marginTop: 0, fontSize: "1.25rem", color: "#111827", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          🛡️ {t("consent.titre", langue)}
        </h2>

        <p style={{ fontSize: "0.9rem", color: "#4b5563", lineHeight: 1.5 }}>
          {t("consent.description", langue)}
        </p>

        <div style={{ margin: "1.25rem 0", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <label 
            style={{ 
              display: "flex", 
              alignItems: "flex-start", 
              gap: "0.75rem", 
              cursor: "pointer", 
              background: "#f9fafb", 
              padding: "0.75rem", 
              borderRadius: "6px",
              border: "1px solid #e5e7eb"
            }}
          >
            <input
              type="checkbox"
              checked={consentPosition}
              onChange={(e) => setConsentPosition(e.target.checked)}
              style={{ width: "20px", height: "20px", marginTop: "2px", accentColor: "#16a34a" }}
            />
            <span style={{ fontSize: "0.875rem", color: "#1f2937" }}>
              {t("consent.position", langue)}
            </span>
          </label>

          <label 
            style={{ 
              display: "flex", 
              alignItems: "flex-start", 
              gap: "0.75rem", 
              cursor: "pointer", 
              background: "#f9fafb", 
              padding: "0.75rem", 
              borderRadius: "6px",
              border: "1px solid #e5e7eb"
            }}
          >
            <input
              type="checkbox"
              checked={consentPhoto}
              onChange={(e) => setConsentPhoto(e.target.checked)}
              style={{ width: "20px", height: "20px", marginTop: "2px", accentColor: "#16a34a" }}
            />
            <span style={{ fontSize: "0.875rem", color: "#1f2937" }}>
              {t("consent.photo", langue)}
            </span>
          </label>
        </div>

        <div style={{ background: "#f3f4f6", padding: "0.75rem", borderRadius: "6px", fontSize: "0.8rem", color: "#6b7280", marginBottom: "1.25rem" }}>
          <p style={{ margin: "0 0 0.25rem 0" }}>⏱️ {t("consent.duree", langue)}</p>
          <p style={{ margin: 0 }}>🗑️ {t("consent.suppression", langue)}</p>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem" }}>
          <button
            type="button"
            onClick={onRefuser}
            style={{
              padding: "0.6rem 1rem",
              background: "#f3f4f6",
              color: "#374151",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              cursor: "pointer",
              minHeight: "44px"
            }}
          >
            Refuser et saisir à la main
          </button>
          <button
            type="button"
            onClick={handleValider}
            style={{
              padding: "0.6rem 1.25rem",
              background: "#16a34a",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontWeight: 600,
              cursor: "pointer",
              minHeight: "44px"
            }}
          >
            Enregistrer mes choix
          </button>
        </div>
      </div>
    </div>
  );
}
