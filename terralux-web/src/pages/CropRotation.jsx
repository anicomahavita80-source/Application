import { useLangue } from "../lib/LanguageContext";

export default function CropRotation({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", color: "#ffffff" }}>
      <h1 style={{ margin: "0 0 0.5rem 0", fontSize: "1.75rem", fontWeight: 700 }}>
        🔄 Rotation des cultures & Cycles agronomiques
      </h1>
      <p style={{ margin: "0 0 1.5rem 0", color: "#94a3b8", fontSize: "0.9rem" }}>
        Planification sur 3 ans : alternance légumineuses fixatrices d'azote, céréales et tubercules résistants.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem" }}>
        <div style={{ background: "#111C28", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "14px", padding: "1.5rem" }}>
          <span style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 700 }}>SAISON N-1</span>
          <h2 style={{ margin: "0.5rem 0", fontSize: "1.25rem", color: "#ffffff" }}>Maïs local</h2>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "#94a3b8" }}>Consommateur modéré d'azote.</p>
        </div>

        <div style={{ background: "#111C28", border: "1.5px solid #2ee59d", borderRadius: "14px", padding: "1.5rem" }}>
          <span style={{ fontSize: "0.75rem", color: "#2ee59d", fontWeight: 700 }}>SAISON ACTUELLE</span>
          <h2 style={{ margin: "0.5rem 0", fontSize: "1.25rem", color: "#2ee59d" }}>Manioc résistant</h2>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "#cbd5e1" }}>Pénétration racinaire profonde et restructuration du sol.</p>
        </div>

        <div style={{ background: "#111C28", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "14px", padding: "1.5rem" }}>
          <span style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: 700 }}>SAISON N+1 (CONSEILLÉE)</span>
          <h2 style={{ margin: "0.5rem 0", fontSize: "1.25rem", color: "#38bdf8" }}>Niébé / Haricot</h2>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "#94a3b8" }}>Restitution d'azote organique (45 kg N/ha).</p>
        </div>
      </div>
    </div>
  );
}
