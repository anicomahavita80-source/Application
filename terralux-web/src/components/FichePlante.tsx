import { useEffect, useState } from "react";
import { X, CheckCircle, AlertTriangle, ShieldCheck, Heart, Droplets, Sun, Calendar, UserCheck } from "lucide-react";
import { fetchPlanteDetail } from "../api/client";
import type { PlanteDetail } from "../api/types";
import { useI18n } from "../hooks/useI18n";

interface FichePlanteModalProps {
  planteId: string;
  onFermer: () => void;
}

export default function FichePlanteModal({ planteId, onFermer }: FichePlanteModalProps) {
  const { t } = useI18n();
  const [plante, setPlante] = useState<PlanteDetail | null>(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    let actif = true;
    setChargement(true);
    fetchPlanteDetail(planteId)
      .then((data) => {
        if (actif) setPlante(data);
      })
      .finally(() => {
        if (actif) setChargement(false);
      });

    return () => {
      actif = false;
    };
  }, [planteId]);

  return (
    <div
      role="dialog"
      aria-labelledby="modal-plante-titre"
      aria-modal="true"
      className="fixed inset-0 z-[2000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
        {/* En-tête */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <span className="text-xs font-semibold text-emerald-700 tracking-wider uppercase">
              {plante?.famille || "Espèce végétale"}
            </span>
            <h2 id="modal-plante-titre" className="text-2xl font-bold text-slate-900">
              {plante?.nom || planteId}
            </h2>
            {plante?.nomScientifique && (
              <p className="text-sm italic text-slate-500">{plante.nomScientifique}</p>
            )}
            {plante?.nomMalgache && (
              <p className="text-xs font-medium text-emerald-800 mt-0.5">
                🇲🇬 Anarana amin'ny teny malagasy : {plante.nomMalgache}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onFermer}
            aria-label={t("app.fermer")}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {chargement ? (
          <div className="py-12 text-center text-sm text-slate-500 animate-pulse">
            Chargement des détails botaniques et agronomiques...
          </div>
        ) : plante ? (
          <div className="space-y-5">
            {/* Statut de validation scientifique */}
            {plante.statut_validation === "valide" ? (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-2.5 text-xs text-emerald-900">
                <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block">{t("resultat.valide")}</span>
                  {plante.expertValidateur && (
                    <span className="text-slate-600 flex items-center gap-1 mt-0.5">
                      <UserCheck className="w-3.5 h-3.5" />
                      Validé par {plante.expertValidateur} ({plante.dateValidation})
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-2.5 text-xs text-amber-900">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block">{t("resultat.nonValide")}</span>
                  <span className="text-slate-600">
                    Fiche provisoire compilée par modèle automatique, en attente de validation par les experts.
                  </span>
                </div>
              </div>
            )}

            {/* Pourquoi la planter */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-emerald-600" />
                <span>Pourquoi la planter ?</span>
              </h3>
              {/* Rendu strict en texte brut sans dangerouslySetInnerHTML (Règle de sécurité XSS) */}
              <p className="text-sm text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-100 leading-relaxed">
                {plante.pourquoiPlanter}
              </p>
            </div>

            {/* Ce qu'elle apprécie */}
            {plante.ceQuelleApprecie && plante.ceQuelleApprecie.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-amber-600" />
                  <span>Conditions optimales</span>
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                  {plante.ceQuelleApprecie.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Ses sensibilités */}
            {plante.sesSensibilites && plante.sesSensibilites.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Sensibilités et facteurs limitants</span>
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700">
                  {plante.sesSensibilites.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-2"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Données agronomiques complémentaires */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              {plante.climatOptimal && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
                    <Droplets className="w-3.5 h-3.5 text-blue-500" /> Climat recommandé
                  </span>
                  <span className="font-semibold text-slate-800">{plante.climatOptimal}</span>
                </div>
              )}
              {plante.rendementMoyen && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-500" /> Rendement estimé
                  </span>
                  <span className="font-semibold text-slate-800">{plante.rendementMoyen}</span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-600">Détails de la plante introuvables.</p>
        )}

        <div className="pt-2">
          <button
            type="button"
            onClick={onFermer}
            className="w-full py-3 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-colors"
          >
            {t("app.fermer")}
          </button>
        </div>
      </div>
    </div>
  );
}
