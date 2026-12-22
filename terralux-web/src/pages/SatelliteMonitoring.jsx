import { useLangue } from "../lib/LanguageContext";

export default function SatelliteMonitoring({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", color: "#ffffff" }}>
      <h1 style={{ margin: "0 0 0.5rem 0", fontSize: "1.75rem", fontWeight: 700 }}>
        🛰️ Surveillance Satellitaire & Télédétection
      </h1>
      <p style={{ margin: "0 0 1.5rem 0", color: "#94a3b8", fontSize: "0.9rem" }}>
        Résolution spectrale Sentinel-2 (Bandes Rouge, Proche Infrarouge) et MODIS (revisite tous les 5 jours).
      </p>

      <div style={{ background: "#111C28", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "16px", padding: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.15rem", color: "#ffffff" }}>Dernière acquisition satellitaire</h2>
          <span style={{ fontSize: "0.8rem", color: "#2ee59d", background: "rgba(46, 229, 157, 0.15)", padding: "0.25rem 0.65rem", borderRadius: "20px", fontWeight: 600 }}>
            Nuages : &lt; 5%
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
          <div style={{ background: "#0B131C", padding: "1rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
            <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase" }}>Indice NDVI</span>
            <p style={{ margin: "0.25rem 0 0", fontSize: "1.4rem", fontWeight: 700, color: "#2ee59d" }}>0.68</p>
          </div>
          <div style={{ background: "#0B131C", padding: "1rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
            <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase" }}>Indice NDWI (Eau)</span>
            <p style={{ margin: "0.25rem 0 0", fontSize: "1.4rem", fontWeight: 700, color: "#38bdf8" }}>0.34</p>
          </div>
          <div style={{ background: "#0B131C", padding: "1rem", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.06)" }}>
            <span style={{ fontSize: "0.75rem", color: "#64748b", textTransform: "uppercase" }}>Température Radiative</span>
            <p style={{ margin: "0.25rem 0 0", fontSize: "1.4rem", fontWeight: 700, color: "#f59e0b" }}>26.4°C</p>
          </div>
        </div>
      </div>
    </div>
  );
}
