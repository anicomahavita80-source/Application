import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import iconUrl from "leaflet/dist/images/marker-icon.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";
import { versLeaflet, type LatLng } from "../lib/coordinates";

// Correction du marqueur invisible avec Vite (Étape 3 du Guide)
const defaultIcon = L.icon({
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

interface ClicCarteProps {
  onChoix: (p: LatLng) => void;
  onZoomChange?: (zoom: number) => void;
}

function ClicCarte({ onChoix, onZoomChange }: ClicCarteProps) {
  const map = useMapEvents({
    click(e) {
      // Leaflet utilise [lat, lng] ; attention à l'ordre
      onChoix({ lat: e.latlng.lat, lon: e.latlng.lng });
    },
    zoomend() {
      onZoomChange?.(map.getZoom());
    },
  });
  return null;
}

interface CarteParcelleProps {
  point: LatLng | null;
  onChoix: (p: LatLng) => void;
  zoomInitial?: number;
  hauteur?: string;
}

export default function CarteParcelle({
  point,
  onChoix,
  zoomInitial = 6,
  hauteur = "480px",
}: CarteParcelleProps) {
  const [zoomActuel, setZoomActuel] = useState<number>(zoomInitial);

  // Centre par défaut : Madagascar (-18.88, 47.5) ou point sélectionné
  const centreDefaut: [number, number] = point
    ? versLeaflet(point)
    : [-18.8792, 47.5079];

  useEffect(() => {
    // S'assurer que le redimensionnement de la carte s'actualise correctement
    window.dispatchEvent(new Event("resize"));
  }, []);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
      {/* Alerte accessibilité / précision si zoom trop faible */}
      {zoomActuel < 13 && (
        <div
          role="status"
          aria-live="polite"
          className="absolute top-3 left-3 right-3 z-[1000] bg-amber-500/90 text-white text-xs sm:text-sm font-medium px-3 py-2 rounded-lg backdrop-blur-sm shadow flex items-center gap-2"
        >
          <span aria-hidden="true">🔍</span>
          <span>
            Zoom faible (niveau {zoomActuel}). Zoomez davantage pour désigner
            précisément votre parcelle agricole.
          </span>
        </div>
      )}

      {/* Conteneur avec hauteur explicite obligatoire pour Leaflet */}
      <div style={{ height: hauteur, width: "100%" }}>
        <MapContainer
          center={centreDefaut}
          zoom={zoomInitial}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Contributeurs OpenStreetMap</a>'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
          <ClicCarte onChoix={onChoix} onZoomChange={setZoomActuel} />
          {point && <Marker position={versLeaflet(point)} />}
        </MapContainer>
      </div>

      {/* Barre d'état des coordonnées sélectionnées */}
      <div className="p-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
          <span>
            {point
              ? `Point choisi : Lat ${point.lat.toFixed(5)}, Lon ${point.lon.toFixed(5)}`
              : "Cliquez sur la carte pour sélectionner un emplacement"}
          </span>
        </div>
        <span className="text-slate-400">Fond cartographique : OpenStreetMap</span>
      </div>
    </div>
  );
}
