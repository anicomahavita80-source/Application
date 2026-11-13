import { useState } from "react";
import { MapPin, Navigation, AlertTriangle, Check, Globe } from "lucide-react";
import CarteParcelle from "./CarteParcelle";
import { coordonneesValides, type LatLng } from "../lib/coordinates";
import { useGeolocation } from "../hooks/useGeolocation";
import { useI18n } from "../hooks/useI18n";

interface LieuSelectorProps {
  pointSelectionne: LatLng | null;
  onValiderPoint: (point: LatLng) => void;
  aConsentementGps: boolean;
  onDemanderConsentementGps: () => void;
}

export default function LieuSelector({
  pointSelectionne,
  onValiderPoint,
  aConsentementGps,
  onDemanderConsentementGps,
}: LieuSelectorProps) {
  const { t } = useI18n();
  const [pointInterne, setPointInterne] = useState<LatLng | null>(pointSelectionne);
  const [modeManuel, setModeManuel] = useState(false);
  const [inputLat, setInputLat] = useState<string>(pointSelectionne ? String(pointSelectionne.lat) : "");
  const [inputLon, setInputLon] = useState<string>(pointSelectionne ? String(pointSelectionne.lon) : "");
  const [erreurValidation, setErreurValidation] = useState<string>("");

  const {
    chargement: geoEnCours,
    erreur: erreurGeo,
    avertissementPrecision,
    precisionM,
    demanderPosition,
  } = useGeolocation();

  // Déclenchement de la géolocalisation
  const handleClicMaPosition = async () => {
    if (!aConsentementGps) {
      onDemanderConsentementGps();
      return;
    }

    const res = await demanderPosition();
    if (res.ok) {
      setPointInterne(res.position);
      setInputLat(String(res.position.lat));
      setInputLon(String(res.position.lon));
    }
  };

  // Validation manuelle de secours (Étape 1 & 4)
  const handleValiderSaisieManuelle = (e: React.FormEvent) => {
    e.preventDefault();
    setErreurValidation("");

    const lat = parseFloat(inputLat.replace(",", "."));
    const lon = parseFloat(inputLon.replace(",", "."));
    const testPoint: LatLng = { lat, lon };

    if (!coordonneesValides(testPoint)) {
      setErreurValidation(t("lieu.erreurCoord"));
      return;
    }

    setPointInterne(testPoint);
  };

  // Sélection rapide des cas de démonstration (Jalon C7)
  const choisirPreset = (lat: number, lon: number) => {
    const p: LatLng = { lat, lon };
    setPointInterne(p);
    setInputLat(String(lat));
    setInputLon(String(lon));
    setErreurValidation("");
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t("lieu.titre")}</h2>
            <p className="text-xs text-slate-500">{t("lieu.instruction")}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClicMaPosition}
          disabled={geoEnCours}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-50 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[44px]"
        >
          <Navigation className={`w-4 h-4 ${geoEnCours ? "animate-spin" : ""}`} aria-hidden="true" />
          <span>{geoEnCours ? t("lieu.positionEnCours") : t("lieu.maPosition")}</span>
        </button>
      </div>

      {/* Raccourcis de démonstration jalon C7 */}
      <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-600">
        <span className="font-medium text-slate-500 flex items-center gap-1">
          <Globe className="w-3.5 h-3.5 text-slate-400" />
          Démonstration jalon C7 :
        </span>
        <button
          type="button"
          onClick={() => choisirPreset(-18.8792, 47.5079)}
          className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 font-medium transition-colors"
        >
          🇲🇬 Madagascar (Antananarivo)
        </button>
        <button
          type="button"
          onClick={() => choisirPreset(49.6116, 6.1319)}
          className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200 font-medium transition-colors"
        >
          🇪🇺 Europe (Luxembourg)
        </button>
      </div>

      {/* Gestion des 3 cas d'erreurs de position (refus, indisponible, délai) */}
      {erreurGeo && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm space-y-2"
        >
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>
              {erreurGeo === "refuse" && t("lieu.positionRefusee")}
              {erreurGeo === "delai" && t("lieu.positionDelai")}
              {erreurGeo === "indisponible" && t("lieu.positionIndisponible")}
            </span>
          </div>
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setModeManuel(true)}
              className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 font-medium hover:bg-amber-100/50 text-amber-900 transition-colors"
            >
              {t("lieu.saisieManuelle")}
            </button>
            {erreurGeo === "delai" && (
              <button
                type="button"
                onClick={handleClicMaPosition}
                className="px-3 py-1.5 rounded-lg bg-amber-700 text-white font-medium hover:bg-amber-800 transition-colors"
              >
                {t("app.reessayer")}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Avertissement si précision GPS faible (> 1000m) */}
      {avertissementPrecision && precisionM && (
        <div
          role="status"
          className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center gap-2"
        >
          <AlertTriangle className="w-4 h-4 text-blue-700 shrink-0" />
          <span>{t("lieu.precisionFaible", { precision: Math.round(precisionM) })}</span>
        </div>
      )}

      {/* Carte Leaflet interactive */}
      <CarteParcelle
        point={pointInterne}
        onChoix={(p) => {
          setPointInterne(p);
          setInputLat(String(p.lat));
          setInputLon(String(p.lon));
          setErreurValidation("");
        }}
        hauteur="420px"
      />

      {/* Saisie manuelle de secours pour l'accessibilité */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => setModeManuel(!modeManuel)}
          className="text-xs text-slate-500 hover:text-slate-800 underline transition-colors"
        >
          {modeManuel ? "Masquer la saisie manuelle" : "Alternative d'accessibilité : saisie manuelle"}
        </button>

        {modeManuel && (
          <form
            onSubmit={handleValiderSaisieManuelle}
            className="mt-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3"
          >
            <p className="text-xs text-slate-600">{t("lieu.saisieTexteAide")}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="lat-input" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t("lieu.latLabel")} (ex: -18.8792)
                </label>
                <input
                  id="lat-input"
                  type="text"
                  value={inputLat}
                  onChange={(e) => setInputLat(e.target.value)}
                  placeholder="-18.8792"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label htmlFor="lon-input" className="block text-xs font-semibold text-slate-700 mb-1">
                  {t("lieu.lonLabel")} (ex: 47.5079)
                </label>
                <input
                  id="lon-input"
                  type="text"
                  value={inputLon}
                  onChange={(e) => setInputLon(e.target.value)}
                  placeholder="47.5079"
                  className="w-full px-3 py-2 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {erreurValidation && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {erreurValidation}
              </p>
            )}

            <button
              type="submit"
              className="px-4 py-2 bg-slate-800 text-white rounded-xl text-xs font-semibold hover:bg-slate-900 transition-colors"
            >
              Appliquer ces coordonnées
            </button>
          </form>
        )}
      </div>

      {/* Bouton de confirmation du lieu */}
      <div className="pt-2">
        <button
          type="button"
          disabled={!pointInterne}
          onClick={() => {
            if (pointInterne) onValiderPoint(pointInterne);
          }}
          className="w-full py-3.5 px-6 rounded-2xl font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 disabled:cursor-not-allowed shadow-md transition-all flex items-center justify-center gap-2 min-h-[48px]"
        >
          <Check className="w-5 h-5" aria-hidden="true" />
          <span>{t("lieu.validerLieu")}</span>
        </button>
      </div>
    </div>
  );
}
