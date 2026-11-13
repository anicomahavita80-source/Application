import { useState } from "react";
import {
  MapPin,
  Calendar,
  Trash2,
  AlertTriangle,
  CloudSun,
  ShieldAlert,
  Sprout,
  Droplets,
  ExternalLink,
} from "lucide-react";
import { useParcelles, type ParcelleEnregistree } from "../hooks/useParcelles";
import { useAlertes } from "../hooks/useAlertes";
import { useI18n } from "../hooks/useI18n";
import Resultat from "./Resultat";

interface VueAgriculteurProps {
  onNouveauDiagnostic: () => void;
}

export default function VueAgriculteur({ onNouveauDiagnostic }: VueAgriculteurProps) {
  const { t } = useI18n();
  const { parcelles, supprimerParcelle, supprimerToutesDonnees } = useParcelles();
  const { data: alertes = [], isLoading: chargementAlertes } = useAlertes();
  const [parcelleDetail, setParcelleDetail] = useState<ParcelleEnregistree | null>(null);

  return (
    <div className="space-y-8">
      {/* 1. Section Alertes Agricoles Immédiates */}
      <section aria-labelledby="alertes-titre" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-rose-50 text-rose-700 rounded-xl">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="alertes-titre" className="text-lg font-bold text-slate-900">
                {t("agri.alertesTitre")}
              </h2>
              <p className="text-xs text-slate-500">
                Veille agro-climatique en temps réel et alertes précoces
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 rounded-full text-slate-600">
            {alertes.length} alertes actives
          </span>
        </div>

        {chargementAlertes ? (
          <div className="p-6 bg-white rounded-3xl border border-slate-200 text-center text-xs text-slate-500 animate-pulse">
            Chargement des alertes météo et pathogènes...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {alertes.map((alt) => {
              const bgSeverite =
                alt.severite === "alerte"
                  ? "bg-rose-50 border-rose-300 text-rose-950"
                  : alt.severite === "vigilance"
                  ? "bg-amber-50 border-amber-300 text-amber-950"
                  : "bg-blue-50 border-blue-200 text-blue-950";

              return (
                <div
                  key={alt.id}
                  className={`p-4 sm:p-5 rounded-3xl border shadow-sm space-y-3 ${bgSeverite}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {alt.type === "cyclone" && <CloudSun className="w-5 h-5 text-rose-600" />}
                      {alt.type === "secheresse" && <Droplets className="w-5 h-5 text-amber-600" />}
                      {alt.type === "semis" && <Sprout className="w-5 h-5 text-emerald-600" />}
                      {alt.type === "maladie" && <ShieldAlert className="w-5 h-5 text-purple-600" />}
                      <h3 className="text-sm font-bold">{alt.titre}</h3>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/80 border border-slate-200">
                      {alt.severite}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-800">
                    {alt.description}
                  </p>

                  {alt.conseilAction && (
                    <div className="p-2.5 bg-white/90 rounded-xl border border-slate-200 text-xs text-slate-900 font-medium">
                      💡 Action recommandée : {alt.conseilAction}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                    <span>{t("agri.alerteDate", { date: alt.date, source: alt.source })}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 2. Section Mes Parcelles */}
      <section aria-labelledby="parcelles-titre" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="parcelles-titre" className="text-lg font-bold text-slate-900">
                {t("agri.mesParcelles")}
              </h2>
              <p className="text-xs text-slate-500">
                Historique de vos parcelles et diagnostics enregistrés
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {parcelles.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Supprimer l'ensemble des parcelles et données locales ?")) {
                    supprimerToutesDonnees();
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Tout effacer</span>
              </button>
            )}

            <button
              type="button"
              onClick={onNouveauDiagnostic}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 shadow-sm transition-colors"
            >
              <Sprout className="w-4 h-4" />
              <span>Nouveau diagnostic</span>
            </button>
          </div>
        </div>

        {/* Modal de détail d'une parcelle sauvegardée */}
        {parcelleDetail && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[2000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{parcelleDetail.nom}</h3>
                  <p className="text-xs text-slate-500">
                    Lat {parcelleDetail.point.lat.toFixed(4)}, Lon {parcelleDetail.point.lon.toFixed(4)} • Enregistrée le {new Date(parcelleDetail.dateEnregistrement).toLocaleDateString()}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setParcelleDetail(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  {t("app.fermer")}
                </button>
              </div>

              {parcelleDetail.photoUrl && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 max-h-56">
                  <img
                    src={parcelleDetail.photoUrl}
                    alt="Photo de la parcelle"
                    className="w-full h-56 object-cover"
                  />
                </div>
              )}

              <Resultat
                etat="ok"
                donnees={parcelleDetail.recommandations}
              />
            </div>
          </div>
        )}

        {/* Liste des parcelles */}
        {parcelles.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 text-center space-y-3">
            <div className="p-4 bg-emerald-50 text-emerald-700 rounded-full inline-block">
              <Sprout className="w-8 h-8" />
            </div>
            <p className="text-sm font-semibold text-slate-700">{t("agri.aucuneParcelle")}</p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Utilisez la carte et le diagnostic pour évaluer une parcelle et l'enregistrer dans votre historique personnel.
            </p>
            <button
              type="button"
              onClick={onNouveauDiagnostic}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors"
            >
              Évaluer ma première parcelle
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {parcelles.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm hover:border-emerald-300 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-base">{p.nom}</h3>
                    <button
                      type="button"
                      onClick={() => supprimerParcelle(p.id)}
                      aria-label="Supprimer cette parcelle"
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Lat {p.point.lat.toFixed(4)}, Lon {p.point.lon.toFixed(4)}</span>
                  </p>

                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{t("agri.derniereVisite", { date: new Date(p.dateEnregistrement).toLocaleDateString() })}</span>
                  </p>

                  <div className="pt-2">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                      Cultures recommandées :
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {p.recommandations.recommandations.slice(0, 3).map((r) => (
                        <span
                          key={r.plante_id}
                          className="px-2 py-0.5 rounded-md text-xs bg-emerald-50 text-emerald-800 font-medium"
                        >
                          {r.nom}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {p.recommandations.recommandations.length} recommandations
                  </span>
                  <button
                    type="button"
                    onClick={() => setParcelleDetail(p)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900 transition-colors"
                  >
                    <span>Consulter</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
