import { useState } from "react";
import { MOCK_PARCELLES_AGRICULTEUR, MOCK_ALERTES_AGRICOLES } from "../api/mockData";
import { useLangue } from "../lib/LanguageContext";
import NewParcelModal from "../components/NewParcelModal";
import "../styles/MesParcelles.css";

export default function MesParcelles({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  const [parcelles, setParcelles] = useState([
    {
      id: "parcel-a",
      nom: "Parcel A",
      localisation: "Antananarivo, Madagascar [-18.8792, 47.5079]",
      status: "Ready",
      statusColor: "#2ee59d",
      culture_actuelle: "Manioc doux",
      surface_ha: 2.4,
    },
    {
      id: "parcel-b",
      nom: "Parcel B",
      localisation: "Bettembourg, Luxembourg [49.518, 6.102]",
      status: "Needs photo",
      statusColor: "#f59e0b",
      culture_actuelle: "Luzerne / Trèfle",
      surface_ha: 5.1,
    },
    {
      id: "parcel-c",
      nom: "Parcel C",
      localisation: "Niamey, Sahel [13.5116, 2.1254]",
      status: "Analyzing",
      statusColor: "#38bdf8",
      culture_actuelle: "Sorgho résistant",
      surface_ha: 3.0,
    },
  ]);

  const [parcelleSelectionnee, setParcelleSelectionnee] = useState(null);
  const [isNewParcelOpen, setIsNewParcelOpen] = useState(false);
  const [messageConfirmation, setMessageConfirmation] = useState("");

  const handleSupprimerParcelle = (id) => {
    if (window.confirm("Supprimer cette parcelle et ses données ?")) {
      setParcelles(parcelles.filter((p) => p.id !== id));
      if (parcelleSelectionnee?.id === id) setParcelleSelectionnee(null);
      setMessageConfirmation("Parcelle supprimée avec succès.");
      setTimeout(() => setMessageConfirmation(""), 3000);
    }
  };

  const handleAddNewParcel = (data) => {
    const newP = {
      id: `parcel-${Date.now()}`,
      nom: `Parcel ${String.fromCharCode(65 + parcelles.length)}`,
      localisation: `${data.coords.lat}, ${data.coords.lon}`,
      status: "Ready",
      statusColor: "#2ee59d",
      culture_actuelle: "Culture recommandée",
      surface_ha: 1.5,
    };
    setParcelles([newP, ...parcelles]);
    setMessageConfirmation("Nouvelle parcelle ajoutée avec succès !");
    setTimeout(() => setMessageConfirmation(""), 3000);
  };

  return (
    <div className="parcelles-container">
      {/* Header matching screenshot 1794681367891.jpg */}
      <div className="parcelles-header">
        <h1 className="parcelles-title">{t("nav.parcelles", currentLang)}</h1>
        <button
          type="button"
          className="btn-add-parcel"
          onClick={() => setIsNewParcelOpen(true)}
        >
          + Add
        </button>
      </div>

      {messageConfirmation && (
        <div className="parcelles-alert-success">{messageConfirmation}</div>
      )}

      {/* Parcel Cards List matching screenshot */}
      <div className="parcelles-list">
        {parcelles.map((p) => (
          <div
            key={p.id}
            className={`parcelle-card ${parcelleSelectionnee?.id === p.id ? "active" : ""}`}
            onClick={() => setParcelleSelectionnee(p)}
          >
            <div className="parcelle-main-info">
              <h2 className="parcelle-name">{p.nom}</h2>
              <span className="parcelle-location">[{p.localisation}]</span>
            </div>

            <div className="parcelle-status-pill" style={{ color: p.statusColor, borderColor: p.statusColor }}>
              {p.status}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Parcel Details Drawer if any */}
      {parcelleSelectionnee && (
        <div className="parcelle-detail-drawer">
          <div className="drawer-header">
            <h3>Détails : {parcelleSelectionnee.nom}</h3>
            <button
              type="button"
              className="btn-delete-parcel"
              onClick={() => handleSupprimerParcelle(parcelleSelectionnee.id)}
            >
              Supprimer la parcelle
            </button>
          </div>

          <div className="drawer-grid">
            <div className="drawer-metric">
              <span className="d-label">Localisation</span>
              <span className="d-val">{parcelleSelectionnee.localisation}</span>
            </div>
            <div className="drawer-metric">
              <span className="d-label">Surface</span>
              <span className="d-val">{parcelleSelectionnee.surface_ha} ha</span>
            </div>
            <div className="drawer-metric">
              <span className="d-label">Culture en place</span>
              <span className="d-val">{parcelleSelectionnee.culture_actuelle}</span>
            </div>
            <div className="drawer-metric">
              <span className="d-label">Statut IA</span>
              <span className="d-val" style={{ color: parcelleSelectionnee.statusColor }}>
                {parcelleSelectionnee.status}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* New Parcel Modal */}
      {isNewParcelOpen && (
        <NewParcelModal
          isOpen={isNewParcelOpen}
          onClose={() => setIsNewParcelOpen(false)}
          onAnalyze={handleAddNewParcel}
        />
      )}
    </div>
  );
}
