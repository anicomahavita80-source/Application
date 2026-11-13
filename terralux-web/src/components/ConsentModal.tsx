import React, { useState } from "react";
import { Shield, MapPin, Camera, AlertCircle, Check } from "lucide-react";
import { useI18n } from "../hooks/useI18n";

interface ConsentModalProps {
  ouvert: boolean;
  onValider: (consentement: { gps: boolean; photo: boolean }) => void;
  onAnnuler: () => void;
}

export default function ConsentModal({ ouvert, onValider, onAnnuler }: ConsentModalProps) {
  const { t } = useI18n();

  // Conformité RGPD / Guide : CASES NON COCHÉES PAR DÉFAUT
  const [consentGps, setConsentGps] = useState(false);
  const [consentPhoto, setConsentPhoto] = useState(false);

  if (!ouvert) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onValider({ gps: consentGps, photo: consentPhoto });
  };

  return (
    <div
      role="dialog"
      aria-labelledby="modal-consent-titre"
      aria-modal="true"
      className="fixed inset-0 z-[2000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center gap-3 text-emerald-800 mb-4">
          <div className="p-3 bg-emerald-100 rounded-2xl">
            <Shield className="w-6 h-6 text-emerald-700" aria-hidden="true" />
          </div>
          <h2 id="modal-consent-titre" className="text-xl font-bold text-slate-900">
            {t("consent.titre")}
          </h2>
        </div>

        <p className="text-sm text-slate-600 mb-5 leading-relaxed">
          {t("consent.explication")}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Bloc 1 : Position géographique */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {t("consent.gpsTitre")}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-normal">
                  {t("consent.gpsTexte")}
                </p>
                <label className="flex items-center gap-2.5 mt-3 cursor-pointer select-none text-xs sm:text-sm font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={consentGps}
                    onChange={(e) => setConsentGps(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-1"
                  />
                  <span>{t("consent.gpsCheckbox")}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Bloc 2 : Photo de la parcelle */}
          <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-slate-50 transition-colors">
            <div className="flex items-start gap-3">
              <Camera className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {t("consent.photoTitre")}
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-normal">
                  {t("consent.photoTexte")}
                </p>
                <label className="flex items-center gap-2.5 mt-3 cursor-pointer select-none text-xs sm:text-sm font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={consentPhoto}
                    onChange={(e) => setConsentPhoto(e.target.checked)}
                    className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 focus:ring-offset-1"
                  />
                  <span>{t("consent.photoCheckbox")}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Avertissement droit à l'effacement */}
          <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-xl text-amber-800 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t("consent.droitSuppression")}</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            <button
              type="button"
              onClick={onAnnuler}
              className="w-full sm:w-1/2 py-3 px-4 rounded-xl text-sm font-medium border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              {t("app.annuler")}
            </button>
            <button
              type="submit"
              className="w-full sm:w-1/2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{t("consent.continuer")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
