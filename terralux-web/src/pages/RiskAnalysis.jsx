import { useLangue } from "../lib/LanguageContext";

export default function RiskAnalysis({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", color: "#ffffff" }}>
      <h1 style={{ margin: "0 0 0.5rem 0", fontSize: "1.75rem", fontWeight: 700 }}>
        ⚠️ Analyse multidimensionnelle des risques climatiques
      </h1>
      <p style={{ margin: "0 0 1.5rem 0", color: "#94a3b8", fontSize: "0.9rem" }}>
        Évaluation combinée des aléas extrêmes, du stress hydrique et de la sensibilité variétale.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
        <div style={{ background: "#111C28", border: "1.5px solid rgba(239, 68, 68, 0.4)", borderRadius: "14px", padding: "1.5rem" }}>
          <span style={{ fontSize: "0.75rem", color: "#ef4444", fontWeight: 700, textTransform: "uppercase" }}>Risque Cyclonique</span>
          <h2 style={{ margin: "0.35rem 0", fontSize: "1.5rem", color: "#ffffff" }}>Élevé (68%)</h2>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "#cbd5e1" }}>Période de trajectoire critique entre janvier et mars.</p>
        </div>

        <div style={{ background: "#111C28", border: "1.5px solid rgba(245, 158, 11, 0.4)", borderRadius: "14px", padding: "1.5rem" }}>
          <span style={{ fontSize: "0.75rem", color: "#f59e0b", fontWeight: 700, textTransform: "uppercase" }}>Risque Sécheresse</span>
          <h2 style={{ margin: "0.35rem 0", fontSize: "1.5rem", color: "#ffffff" }}>Modéré (45%)</h2>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "#cbd5e1" }}>Déficit pluviométrique passager en mi-saison compensé par la réserve du sol.</p>
        </div>

        <div style={{ background: "#111C28", border: "1.5px solid rgba(46, 229, 157, 0.4)", borderRadius: "14px", padding: "1.5rem" }}>
          <span style={{ fontSize: "0.75rem", color: "#2ee59d", fontWeight: 700, textTransform: "uppercase" }}>Risque Pression Ravageurs</span>
          <h2 style={{ margin: "0.35rem 0", fontSize: "1.5rem", color: "#ffffff" }}>Faible (18%)</h2>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "#cbd5e1" }}>Conditions microclimatiques défavorables aux foyers massifs.</p>
        </div>
      </div>
    </div>
  );
}
