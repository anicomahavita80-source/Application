import { useLangue } from "../lib/LanguageContext";

export default function SoilHealth({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", color: "#ffffff" }}>
      <h1 style={{ margin: "0 0 0.5rem 0", fontSize: "1.75rem", fontWeight: 700 }}>
        ♧ {t("app.sol", currentLang)} & Propriétés Pédologiques
      </h1>
      <p style={{ margin: "0 0 1.5rem 0", color: "#94a3b8", fontSize: "0.9rem" }}>
        Modèles SoilGrids mondiaux (pH, carbone organique, azote, texture du sol à 0-30 cm).
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ background: "#111C28", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "1.5rem", borderRadius: "14px" }}>
          <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>Matière Organique</span>
          <h2 style={{ margin: "0.35rem 0", fontSize: "1.75rem", color: "#2ee59d" }}>3.8%</h2>
          <span style={{ fontSize: "0.85rem", color: "#94a3b8" }}>Stabilité structurelle optimale</span>
        </div>

        <div style={{ background: "#111C28", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "1.5rem", borderRadius: "14px" }}>
          <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>pH du Sol</span>
          <h2 style={{ margin: "0.35rem 0", fontSize: "1.75rem", color: "#38bdf8" }}>6.2</h2>
          <span style={{ fontSize: "0.85rem", color: "#94a3b8" }}>Légèrement acide, favorable aux tubercules</span>
        </div>

        <div style={{ background: "#111C28", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "1.5rem", borderRadius: "14px" }}>
          <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase", fontWeight: 700 }}>Texture Dominante</span>
          <h2 style={{ margin: "0.35rem 0", fontSize: "1.35rem", color: "#ffffff" }}>Sableux-Argileux</h2>
          <span style={{ fontSize: "0.85rem", color: "#94a3b8" }}>Perméabilité modérée et bonne aération</span>
        </div>
      </div>
    </div>
  );
}
