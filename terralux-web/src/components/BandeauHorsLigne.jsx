import { t } from "../lib/i18n";

export default function BandeauHorsLigne({ dateDerniereSynchro, langue = "fr", onReessayer }) {
  if (!dateDerniereSynchro) return null;

  const dateFormatee = new Intl.DateTimeFormat(langue === "en" ? "en-US" : langue === "mg" ? "mg-MG" : "fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateDerniereSynchro));

  return (
    <div
      role="status"
      style={{
        background: "#475569",
        color: "#ffffff",
        padding: "0.6rem 1rem",
        borderRadius: "6px",
        marginBottom: "1rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "0.5rem",
        fontSize: "0.875rem"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span>📡</span>
        <span>
          <strong>{t("horsligne.bandeau", langue)} {dateFormatee}</strong>. Les prévisions affichées sont celles en cache.
        </span>
      </div>

      {onReessayer && (
        <button
          onClick={onReessayer}
          style={{
            background: "#ffffff",
            color: "#334155",
            border: "none",
            borderRadius: "4px",
            padding: "0.3rem 0.6rem",
            fontSize: "0.8rem",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Tester la connexion
        </button>
      )}
    </div>
  );
}
