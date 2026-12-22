import { useState } from "react";
import { MOCK_INDICATEURS_ETAT } from "../api/mockData";
import ExportRapportModal from "../components/ExportRapportModal";
import { useLangue } from "../lib/LanguageContext";

export default function VueEtat({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  const [modalExportOuverte, setModalExportOuverte] = useState(false);
  const [regionSelectionnee, setRegionSelectionnee] = useState(MOCK_INDICATEURS_ETAT[0]);

  return (
    <div className="vue-etat-page" style={{ maxWidth: "1100px", margin: "0 auto", color: "#ffffff" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.75rem" }}>
        <div>
          <h1 style={{ margin: "0 0 0.25rem 0", color: "#ffffff", fontSize: "1.75rem", fontWeight: 700 }}>
            🏛️ {t("nav.etat", currentLang)}
          </h1>
          <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.9rem" }}>
            Tableau de bord stratégique pour les décideurs publics, planificateurs territoriaux et ministères de l'Agriculture.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalExportOuverte(true)}
          style={{
            background: "#2ee59d",
            color: "#051a11",
            border: "none",
            padding: "0.6rem 1.35rem",
            borderRadius: "20px",
            fontWeight: 700,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontSize: "0.9rem",
            boxShadow: "0 4px 15px rgba(46, 229, 157, 0.3)",
          }}
        >
          📥 Exporter le rapport (CSV / PDF)
        </button>
      </div>

      {/* CARTOGRAPHIE DU RISQUE RÉGIONAL */}
      <section style={{ background: "#111C28", padding: "1.5rem", borderRadius: "16px", border: "1px solid rgba(255, 255, 255, 0.08)", marginBottom: "1.5rem" }}>
        <h2 style={{ margin: "0 0 1.25rem 0", fontSize: "1.15rem", color: "#ffffff", fontWeight: 700 }}>
          🗺️ Synthèse de vulnérabilité territoriale et priorités d'action
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.25rem" }}>
          {MOCK_INDICATEURS_ETAT.map((r) => {
            const estSelectionne = regionSelectionnee?.region === r.region;
            const styleRisque = {
              eleve: { bg: "rgba(239, 68, 68, 0.15)", border: "rgba(239, 68, 68, 0.4)", badge: "#ef4444", label: "Risque Élevé" },
              modere: { bg: "rgba(245, 158, 11, 0.15)", border: "rgba(245, 158, 11, 0.4)", badge: "#f59e0b", label: "Risque Modéré" },
              faible: { bg: "rgba(46, 229, 157, 0.15)", border: "rgba(46, 229, 157, 0.4)", badge: "#2ee59d", label: "Risque Faible" },
            }[r.niveau_risque_global] || { bg: "#0B131C", border: "rgba(255,255,255,0.1)", badge: "#64748b", label: "Inconnu" };

            return (
              <div
                key={r.region}
                onClick={() => setRegionSelectionnee(r)}
                style={{
                  background: estSelectionne ? "#152434" : "#0B131C",
                  border: estSelectionne ? "1.5px solid #2ee59d" : `1px solid ${styleRisque.border}`,
                  borderRadius: "12px",
                  padding: "1.25rem",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow: estSelectionne ? "0 0 15px rgba(46, 229, 157, 0.15)" : "none",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <h3 style={{ margin: 0, fontSize: "1.05rem", color: "#ffffff", fontWeight: 700 }}>{r.region}</h3>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, padding: "0.25rem 0.6rem", borderRadius: "20px", background: styleRisque.bg, color: styleRisque.badge, border: `1px solid ${styleRisque.border}` }}>
                    {styleRisque.label}
                  </span>
                </div>

                <div style={{ fontSize: "0.85rem", color: "#94a3b8", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                  <div>🌱 NDVI moyen : <strong style={{ color: "#ffffff" }}>{r.ndvi_moyen}</strong></div>
                  <div>💧 Stress hydrique : <strong style={{ color: "#ffffff" }}>{r.stress_hydrique}</strong></div>
                  <div>🌾 Insécurité alimentaire : <strong style={{ color: "#ffffff" }}>{r.insecurite_alimentaire_estimee}</strong></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* DÉTAIL DE LA RÉGION SÉLECTIONNÉE */}
      {regionSelectionnee && (
        <section style={{ background: "#111C28", padding: "1.5rem", borderRadius: "16px", border: "1px solid rgba(255, 255, 255, 0.08)" }}>
          <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.15rem", color: "#ffffff", fontWeight: 700 }}>
            📍 Focus Décisionnel : {regionSelectionnee.region}
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
            <div style={{ background: "#0B131C", padding: "1rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>Parcelles suivies</span>
              <p style={{ margin: "0.25rem 0 0", fontSize: "1.4rem", fontWeight: 700, color: "#ffffff" }}>{regionSelectionnee.parcelles_actives || "1 420"}</p>
            </div>
            <div style={{ background: "#0B131C", padding: "1rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>Surfaces en alerte</span>
              <p style={{ margin: "0.25rem 0 0", fontSize: "1.4rem", fontWeight: 700, color: "#f59e0b" }}>{regionSelectionnee.surfaces_alerte_ha || "340 ha"}</p>
            </div>
            <div style={{ background: "#0B131C", padding: "1rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>Rendement moyen prévu</span>
              <p style={{ margin: "0.25rem 0 0", fontSize: "1.4rem", fontWeight: 700, color: "#2ee59d" }}>{regionSelectionnee.rendement_moyen || "2.8 t/ha"}</p>
            </div>
          </div>
        </section>
      )}

      {/* MODALE D'EXPORTATION */}
      <ExportRapportModal
        isOpen={modalExportOuverte}
        onClose={() => setModalExportOuverte(false)}
        langue={currentLang}
      />
    </div>
  );
}
