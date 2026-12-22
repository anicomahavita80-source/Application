import { useState } from "react";

export default function ExportRapportModal({ isOpen, onClose, donneesRegions }) {
  const [format, setFormat] = useState("csv");
  const [telechargementEnCours, setTelechargementEnCours] = useState(false);

  if (!isOpen) return null;

  const handleExport = () => {
    setTelechargementEnCours(true);

    if (format === "csv") {
      // Générer le CSV des indicateurs territoriaux
      const entetes = ["Region", "Pays", "Degre_Erosion_Sol", "Reserve_Eau_Pct", "NDVI_Vegetation", "Carbone_Stocke_t_ha", "Niveau_Risque_Global"];
      const lignes = donneesRegions.map((r) => [
        `"${r.region}"`,
        `"${r.pays}"`,
        `"${r.sols_degres_erosion}"`,
        r.reserve_eau_pourcent,
        r.indice_vegetation_ndvi,
        r.carbone_stocke_t_ha,
        `"${r.niveau_risque_global}"`
      ].join(","));

      const contenuCsv = [entetes.join(","), ...lignes].join("\n");
      const blob = new Blob([contenuCsv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const lien = document.createElement("a");
      lien.setAttribute("href", url);
      lien.setAttribute("download", `rapport_terralux_resilience_${Date.now()}.csv`);
      document.body.appendChild(lien);
      lien.click();
      document.body.removeChild(lien);
      URL.revokeObjectURL(url);
    } else {
      // Export PDF simulé via impression ou téléchargement
      window.print();
    }

    setTelechargementEnCours(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titre-export"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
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
          borderRadius: "8px",
          maxWidth: "460px",
          width: "100%",
          padding: "1.5rem"
        }}
      >
        <h3 id="titre-export" style={{ margin: "0 0 0.5rem 0", color: "#111827" }}>
          📑 Exporter le rapport d'analyse territoriale
        </h3>
        <p style={{ fontSize: "0.875rem", color: "#4b5563" }}>
          Ce rapport compile les indicateurs de résilience, d'érosion des sols, de ressources en eau et de suivi des foyers phytosanitaires.
        </p>

        <div style={{ margin: "1rem 0" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.85rem", fontWeight: 600 }}>
            Format d'exportation :
          </label>
          <div style={{ display: "flex", gap: "1rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
              <input 
                type="radio" 
                name="format" 
                value="csv" 
                checked={format === "csv"} 
                onChange={() => setFormat("csv")} 
              />
              Tableur CSV (Données brutes)
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }}>
              <input 
                type="radio" 
                name="format" 
                value="pdf" 
                checked={format === "pdf"} 
                onChange={() => setFormat("pdf")} 
              />
              Document PDF synthétique
            </label>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", marginTop: "1.25rem" }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              padding: "0.5rem 0.8rem",
              background: "#f3f4f6",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleExport}
            disabled={telechargementEnCours}
            style={{
              padding: "0.5rem 1rem",
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 600
            }}
          >
            {telechargementEnCours ? "Préparation..." : "Télécharger le rapport"}
          </button>
        </div>
      </div>
    </div>
  );
}
