import { useState } from "react";
import { MOCK_PREVISIONS_CLIMAT } from "../api/mockData";

export default function FrisePrevisions({ previsions = MOCK_PREVISIONS_CLIMAT, langue = "fr" }) {
  const [vueTabulaire, setVueTabulaire] = useState(false);

  return (
    <div className="frise-previsions-container" style={{ background: "#ffffff", padding: "1.25rem", borderRadius: "8px", border: "1px solid #e2e8f0", margin: "1rem 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "1.1rem", color: "#1e293b", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            📊 Frise agro-climatique : Passé et Prévisions
          </h3>
          <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.85rem", color: "#64748b" }}>
            Zone d'incertitude affichée : la prévision n'est jamais une certitude unique.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVueTabulaire(!vueTabulaire)}
          style={{
            background: "#f1f5f9",
            border: "1px solid #cbd5e1",
            padding: "0.4rem 0.75rem",
            borderRadius: "6px",
            fontSize: "0.8rem",
            cursor: "pointer",
            minHeight: "44px"
          }}
        >
          {vueTabulaire ? "👁️ Afficher les graphiques" : "📋 Tableau accessible (WCAG)"}
        </button>
      </div>

      {!vueTabulaire ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {previsions.map((prev) => {
            const min = prev.pluviometrie_prevue_min;
            const moy = prev.pluviometrie_prevue_moy;
            const max = prev.pluviometrie_prevue_max;
            const echelleMax = 350;

            const leftPct = (min / echelleMax) * 100;
            const widthPct = Math.max(5, ((max - min) / echelleMax) * 100);
            const moyPct = (moy / echelleMax) * 100;

            return (
              <div key={prev.periode} style={{ borderBottom: "1px solid #f1f5f9", paddingBottom: "0.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", marginBottom: "0.25rem" }}>
                  <span style={{ fontWeight: 600, color: "#1e293b" }}>{prev.periode}</span>
                  <span style={{ color: "#475569" }}>
                    Historique : <strong>{prev.pluviometrie_historique_mm} mm</strong> | 
                    Plage prévue : <strong>[{min} à {max} mm]</strong> (Moy : {moy} mm)
                  </span>
                </div>

                {/* Barre visuelle avec zone d'incertitude */}
                <div style={{ position: "relative", height: "26px", background: "#f8fafc", borderRadius: "4px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
                  {/* Zone d'incertitude (fourchette min - max) */}
                  <div
                    title={`Intervalle prévisionnel : ${min} à ${max} mm`}
                    style={{
                      position: "absolute",
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      height: "100%",
                      backgroundColor: "#bae6fd",
                      borderLeft: "2px solid #0284c7",
                      borderRight: "2px solid #0284c7"
                    }}
                  />
                  {/* Marqueur médiane */}
                  <div
                    title={`Valeur médiane estimée : ${moy} mm`}
                    style={{
                      position: "absolute",
                      left: `${moyPct}%`,
                      top: 0,
                      bottom: 0,
                      width: "3px",
                      backgroundColor: "#0369a1",
                      zIndex: 2
                    }}
                  />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "#64748b", marginTop: "0.25rem" }}>
                  <span>Temp. {prev.temperature_min_c}°C à {prev.temperature_max_c}°C</span>
                  <span>Indice sécheresse SPI : {prev.indice_secheresse_spi < -1 ? "⚠️ Sec (-" + Math.abs(prev.indice_secheresse_spi) + ")" : "Normal"}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Tableau accessible conforme WCAG */
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem", textAlign: "left" }}>
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "2px solid #cbd5e1" }}>
                <th style={{ padding: "0.5rem" }}>Période</th>
                <th style={{ padding: "0.5rem" }}>Historique (mm)</th>
                <th style={{ padding: "0.5rem" }}>Prévu Min (mm)</th>
                <th style={{ padding: "0.5rem" }}>Prévu Médian (mm)</th>
                <th style={{ padding: "0.5rem" }}>Prévu Max (mm)</th>
                <th style={{ padding: "0.5rem" }}>Températures</th>
                <th style={{ padding: "0.5rem" }}>État hydrique</th>
              </tr>
            </thead>
            <tbody>
              {previsions.map((prev, idx) => (
                <tr key={idx} style={{ borderBottom: "1px solid #e2e8f0" }}>
                  <td style={{ padding: "0.5rem", fontWeight: 600 }}>{prev.periode}</td>
                  <td style={{ padding: "0.5rem" }}>{prev.pluviometrie_historique_mm}</td>
                  <td style={{ padding: "0.5rem", color: "#0284c7" }}>{prev.pluviometrie_prevue_min}</td>
                  <td style={{ padding: "0.5rem", fontWeight: 600 }}>{prev.pluviometrie_prevue_moy}</td>
                  <td style={{ padding: "0.5rem", color: "#0284c7" }}>{prev.pluviometrie_prevue_max}</td>
                  <td style={{ padding: "0.5rem" }}>{prev.temperature_min_c}°C à {prev.temperature_max_c}°C</td>
                  <td style={{ padding: "0.5rem" }}>{prev.indice_secheresse_spi < -1 ? "⚠️ Sécheresse" : "Équilibré"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
