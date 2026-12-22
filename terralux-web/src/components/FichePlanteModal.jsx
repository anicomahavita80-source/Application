import { t } from "../lib/i18n";

export default function FichePlanteModal({ plante, onClose, langue = "fr" }) {
  if (!plante) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titre-fiche-plante"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 10000,
        padding: "1rem"
      }}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          maxWidth: "600px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "1.75rem",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid #e2e8f0", paddingBottom: "1rem" }}>
          <div>
            <h2 id="titre-fiche-plante" style={{ margin: "0 0 0.25rem 0", color: "#0f172a", fontSize: "1.4rem" }}>
              🌱 {plante.nom_commun || plante.plante_id}
            </h2>
            {plante.nom_scientifique && (
              <p style={{ margin: 0, fontStyle: "italic", color: "#64748b", fontSize: "0.95rem" }}>
                {plante.nom_scientifique}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer la fiche"
            style={{
              background: "#f1f5f9",
              border: "none",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              fontSize: "1.2rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            ×
          </button>
        </div>

        {/* Statut de validation agronomique */}
        <div style={{ marginTop: "1rem" }}>
          {plante.statut_validation === "non_valide" ? (
            <div 
              role="status"
              style={{
                background: "#fef3c7",
                border: "1px solid #fde68a",
                color: "#92400e",
                padding: "0.6rem 0.9rem",
                borderRadius: "6px",
                fontSize: "0.85rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}
            >
              ⚠️ <strong>{t("resultat.non_valide", langue)}</strong> (Relecture scientifique par agronome en cours).
            </div>
          ) : (
            <div 
              style={{
                background: "#ecfdf5",
                border: "1px solid #a7f3d0",
                color: "#065f46",
                padding: "0.6rem 0.9rem",
                borderRadius: "6px",
                fontSize: "0.85rem"
              }}
            >
              ✓ <strong>Fiche agronomique validée</strong> {plante.expert_validateur ? `(${plante.expert_validateur})` : ""}
            </div>
          )}
        </div>

        <div style={{ marginTop: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <h4 style={{ margin: "0 0 0.4rem 0", color: "#1e293b" }}>💡 Pourquoi planter cette variété ?</h4>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.5 }}>{plante.pourquoi}</p>
          </div>

          {plante.ce_qu_elle_apprecie && (
            <div>
              <h4 style={{ margin: "0 0 0.4rem 0", color: "#1e293b" }}>☀️ Ce qu'elle apprécie :</h4>
              <ul style={{ margin: 0, paddingLeft: "1.25rem", color: "#334155" }}>
                {plante.ce_qu_elle_apprecie.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: "0.25rem" }}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {plante.sensibilites && (
            <div>
              <h4 style={{ margin: "0 0 0.4rem 0", color: "#1e293b" }}>⚠️ Ses sensibilités :</h4>
              <ul style={{ margin: 0, paddingLeft: "1.25rem", color: "#334155" }}>
                {plante.sensibilites.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: "0.25rem" }}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Formulations prudentes pour les risques sanitaires et maladies */}
          {plante.risques_maladies_frequentes && plante.risques_maladies_frequentes.length > 0 && (
            <div style={{ background: "#fff7ed", padding: "0.75rem", borderRadius: "6px", border: "1px solid #fed7aa" }}>
              <h4 style={{ margin: "0 0 0.25rem 0", color: "#9a3412" }}>🔬 Veille sanitaire & maladies :</h4>
              <p style={{ margin: "0 0 0.5rem 0", fontSize: "0.85rem", color: "#7c2d12" }}>
                <em>Formulation prudente :</em> Des conditions météo humides peuvent constituer une hypothèse favorable à ces pathologies. En cas de doute, consultez un conseiller agricole de proximité.
              </p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {plante.risques_maladies_frequentes.map((m, idx) => (
                  <span key={idx} style={{ background: "#ffedd5", color: "#9a3412", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.8rem" }}>
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", background: "#f8fafc", padding: "0.75rem", borderRadius: "6px" }}>
            <div>
              <span style={{ fontSize: "0.8rem", color: "#64748b" }}>Cycle végétatif :</span>
              <p style={{ margin: 0, fontWeight: 600, color: "#1e293b" }}>{plante.cycle_vegetatif_jours || 120} jours</p>
            </div>
            <div>
              <span style={{ fontSize: "0.8rem", color: "#64748b" }}>Besoins en eau :</span>
              <p style={{ margin: 0, fontWeight: 600, color: "#1e293b" }}>{plante.besoins_eau_mm ? `${plante.besoins_eau_mm} mm` : "Modérés"}</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: "1.5rem", textAlign: "right" }}>
          <button
            onClick={onClose}
            style={{
              padding: "0.6rem 1.25rem",
              background: "#16a34a",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 600,
              minHeight: "44px"
            }}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
