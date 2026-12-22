import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import icone from "leaflet/dist/images/marker-icon.png";
import ombre from "leaflet/dist/images/marker-shadow.png";
import { versLeaflet, coordonneesValides } from "../lib";
import { t } from "../lib/i18n";

// Correction du marqueur invisible avec Vite (le chemin des assets Leaflet est cassé sans cela)
L.Marker.prototype.options.icon = L.icon({
  iconUrl: icone,
  shadowUrl: ombre,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function ClicCarte({ onChoix, onZoomChange }) {
  const map = useMapEvents({
    click(e) {
      onChoix({ lat: e.latlng.lat, lon: e.latlng.lng }); // lat puis lon : attention à l'ordre !
    },
    zoomend() {
      if (onZoomChange) {
        onZoomChange(map.getZoom());
      }
    },
  });
  return null;
}

export default function CarteParcelle({ 
  point, 
  onChoix, 
  langue = "fr", 
  centreInitial = [49.6, 6.1] 
}) {
  const [zoomActuel, setZoomActuel] = useState(8);
  const [saisieManuelle, setSaisieManuelle] = useState({
    lat: point ? point.lat.toFixed(4) : "",
    lon: point ? point.lon.toFixed(4) : "",
  });
  const [erreurSaisie, setErreurSaisie] = useState("");

  const handleValidationManuelle = (e) => {
    e.preventDefault();
    const lat = parseFloat(saisieManuelle.lat);
    const lon = parseFloat(saisieManuelle.lon);
    const candidat = { lat, lon };

    if (!coordonneesValides(candidat)) {
      setErreurSaisie("Coordonnées géographiques non valides (lat entre -90 et +90, lon entre -180 et +180).");
      return;
    }
    setErreurSaisie("");
    onChoix(candidat);
  };

  return (
    <div className="carte-parcelle-container" style={{ margin: "1rem 0" }}>
      <div style={{ marginBottom: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ margin: 0, fontSize: "0.95rem", color: "#374151" }}>
          📍 <strong>{t("carte.aide", langue)}</strong>
        </p>
        {point && (
          <span style={{ fontSize: "0.85rem", background: "#ecfdf5", color: "#065f46", padding: "0.25rem 0.5rem", borderRadius: "4px" }}>
            Lat : {point.lat.toFixed(5)} | Lon : {point.lon.toFixed(5)}
          </span>
        )}
      </div>

      {zoomActuel < 10 && (
        <div 
          role="status"
          style={{
            background: "#fffbeb",
            color: "#92400e",
            border: "1px solid #fde68a",
            padding: "0.5rem 0.75rem",
            borderRadius: "6px",
            fontSize: "0.85rem",
            marginBottom: "0.5rem"
          }}
        >
          🔍 {t("carte.zoom_invite", langue)}
        </div>
      )}

      {/* Conteneur avec hauteur explicite obligatoire pour Leaflet */}
      <div style={{ height: "400px", width: "100%", borderRadius: "8px", overflow: "hidden", border: "1px solid #d1d5db" }}>
        <MapContainer 
          center={point ? versLeaflet(point) : centreInitial} 
          zoom={point ? 12 : 8} 
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributeurs'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <ClicCarte onChoix={onChoix} onZoomChange={setZoomActuel} />
          {point && <Marker position={versLeaflet(point)} />}
        </MapContainer>
      </div>

      {/* Alternative accessible pour les utilisateurs avec lecteur d'écran ou saisie manuelle */}
      <details style={{ marginTop: "0.75rem", background: "#f9fafb", padding: "0.75rem", borderRadius: "6px" }}>
        <summary style={{ cursor: "pointer", fontWeight: 600, color: "#4b5563" }}>
          ⌨️ {t("carte.alt_texte", langue)}
        </summary>
        <form onSubmit={handleValidationManuelle} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-end", marginTop: "0.5rem", flexWrap: "wrap" }}>
          <div>
            <label htmlFor="input-lat" style={{ display: "block", fontSize: "0.8rem", color: "#4b5563" }}>Latitude :</label>
            <input
              id="input-lat"
              type="number"
              step="any"
              value={saisieManuelle.lat}
              onChange={(e) => setSaisieManuelle({ ...saisieManuelle, lat: e.target.value })}
              placeholder="ex: -19.865"
              style={{ padding: "0.4rem", borderRadius: "4px", border: "1px solid #d1d5db" }}
            />
          </div>
          <div>
            <label htmlFor="input-lon" style={{ display: "block", fontSize: "0.8rem", color: "#4b5563" }}>Longitude :</label>
            <input
              id="input-lon"
              type="number"
              step="any"
              value={saisieManuelle.lon}
              onChange={(e) => setSaisieManuelle({ ...saisieManuelle, lon: e.target.value })}
              placeholder="ex: 47.033"
              style={{ padding: "0.4rem", borderRadius: "4px", border: "1px solid #d1d5db" }}
            />
          </div>
          <button 
            type="submit" 
            style={{ 
              padding: "0.45rem 0.9rem", 
              background: "#16a34a", 
              color: "#fff", 
              border: "none", 
              borderRadius: "4px", 
              cursor: "pointer",
              fontWeight: 500
            }}
          >
            Valider les coordonnées
          </button>
        </form>
        {erreurSaisie && <p role="alert" style={{ color: "#dc2626", fontSize: "0.85rem", marginTop: "0.25rem" }}>{erreurSaisie}</p>}
      </details>
    </div>
  );
}
