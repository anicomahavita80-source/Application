import { useState } from "react";
import { niveauConfiance } from "../lib";
import { t } from "../lib/i18n";
import { MOCK_PLANTES_DETAILS } from "../api/mockData";
import FichePlanteModal from "./FichePlanteModal";

export default function Resultat({ 
  etat, 
  donnees, 
  onRetry, 
  langue = "fr" 
}) {
  const [planteSelectionnee, setPlanteSelectionnee] = useState(null);

  if (etat === "chargement") {
    return (
      <div 
        role="status" 
        style={{
          padding: "2rem",
          textAlign: "center",
          background: "#f0fdf4",
          borderRadius: "8px",
          border: "1px solid #bbf7d0",
          margin: "1rem 0"
        }}
      >
        <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>⏳</div>
        <p style={{ margin: 0, fontWeight: 600, color: "#166534" }}>
          {t("resultat.chargement", langue)}
        </p>
        <small style={{ color: "#15803d" }}>
          Croisement des données satellites, climatiques et analyse terrain...
        </small>
      </div>
    );
  }

  if (etat === "erreur" || !donnees) {
    return (
      <div 
        role="alert" 
        style={{
          padding: "1.5rem",
          background: "#fef2f2",
          border: "1px solid #fecaca",
          borderRadius: "8px",
          color: "#991b1b",
          margin: "1rem 0"
        }}
      >
        <p style={{ margin: "0 0 0.75rem 0", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem" }}>
          ⚠️ {t("resultat.erreur", langue)}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            style={{
              background: "#dc2626",
              color: "white",
              border: "none",
              padding: "0.5rem 1rem",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 600,
              minHeight: "44px"
            }}
          >
            🔄 Réessayer la requête
          </button>
        )}
      </div>
    );
  }

  const badgesConfiance = {
    faible: { texte: t("confiance.faible", langue), bg: "#fee2e2", color: "#991b1b", icon: "⚠️" },
    moyenne: { texte: t("confiance.moyenne", langue), bg: "#fef3c7", color: "#92400e", icon: "⚖️" },
    elevee: { texte: t("confiance.elevee", langue), bg: "#dcfce7", color: "#166534", icon: "✓" },
  };

  return (
    <section className="recommandations-section" style={{ margin: "1rem 0" }}>
      {/* Alerte honnête en cas de données partielles / dégradées */}
      {donnees.degrade && (
        <div 
          role="status"
          style={{
            background: "#fffbeb",
            border: "1px solid #fde68a",
            color: "#92400e",
            padding: "0.75rem 1rem",
            borderRadius: "6px",
            marginBottom: "1rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
        >
          <span>⚠️</span>
          <span>{t("resultat.partiel", langue)}</span>
        </div>
      )}

      {donnees.recommandations.length === 0 ? (
        <p style={{ color: "#64748b", fontStyle: "italic", textAlign: "center", padding: "1.5rem" }}>
          {t("resultat.vide", langue)}
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {donnees.recommandations.map((r) => {
            const niveau = niveauConfiance(r.confiance);
            const badge = badgesConfiance[niveau];
            const detailComplet = MOCK_PLANTES_DETAILS[r.plante_id] || {
              nom_commun: r.nom_commun || r.plante_id,
              nom_scientifique: "",
              pourquoi: r.pourquoi,
              statut_validation: r.statut_validation
            };

            return (
              <article 
                key={r.plante_id}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  padding: "1.25rem",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
                  <div>
                    <h3 style={{ margin: "0 0 0.25rem 0", color: "#0f172a", fontSize: "1.15rem" }}>
                      🌿 {detailComplet.nom_commun || r.nom_commun || r.plante_id}
                    </h3>
                    <small style={{ color: "#64748b" }}>Identifiant : {r.plante_id}</small>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span 
                      style={{
                        background: badge.bg,
                        color: badge.color,
                        padding: "0.25rem 0.6rem",
                        borderRadius: "9999px",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem"
                      }}
                    >
                      <span>{badge.icon}</span>
                      <span>{t("confiance.titre", langue)} {badge.texte}</span>
                    </span>
                  </div>
                </div>

                {/* Explication générée par IA affichée strictement en texte brut (pas de dangerouslySetInnerHTML) */}
                <p style={{ color: "#334155", margin: "0.75rem 0", lineHeight: 1.5 }}>
                  {r.pourquoi}
                </p>

                <div style={{ fontSize: "0.85rem", color: "#64748b", margin: "0.5rem 0" }}>
                  <strong>{t("resultat.sources", langue)}</strong> {r.sources_utilisees.join(", ")}
                </div>

                {/* Alerte statut de validation agronomique */}
                {r.statut_validation === "non_valide" && (
                  <p 
                    role="alert" 
                    style={{
                      background: "#fef3c7",
                      color: "#92400e",
                      padding: "0.4rem 0.6rem",
                      borderRadius: "4px",
                      fontSize: "0.8rem",
                      margin: "0.5rem 0"
                    }}
                  >
                    ⚠️ {t("resultat.non_valide", langue)}
                  </p>
                )}

                {r.avertissements && r.avertissements.length > 0 && (
                  <div style={{ marginTop: "0.5rem" }}>
                    {r.avertissements.map((av, idx) => (
                      <p key={idx} style={{ color: "#b45309", fontSize: "0.8rem", margin: "0.2rem 0" }}>
                        ⚠️ {av}
                      </p>
                    ))}
                  </div>
                )}

                <div style={{ marginTop: "0.75rem", display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="button"
                    onClick={() => setPlanteSelectionnee(detailComplet)}
                    style={{
                      background: "#f8fafc",
                      border: "1px solid #cbd5e1",
                      padding: "0.4rem 0.8rem",
                      borderRadius: "6px",
                      fontSize: "0.85rem",
                      cursor: "pointer",
                      fontWeight: 500,
                      color: "#1e293b",
                      minHeight: "44px"
                    }}
                  >
                    📖 Consulter la fiche complète
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Modale de fiche détaillée d'une plante */}
      {planteSelectionnee && (
        <FichePlanteModal
          plante={planteSelectionnee}
          onClose={() => setPlanteSelectionnee(null)}
          langue={langue}
        />
      )}
    </section>
  );
}
