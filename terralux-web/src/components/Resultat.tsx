import { useState } from "react";
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle,
  ExternalLink,
  Info,
  ShieldAlert,
  ShieldCheck,
  Sprout,
  UserCheck,
} from "lucide-react";
import type { ReponseRecommandations, Reco } from "../api/types";
import { niveauConfianceInfo, type NiveauConfiance } from "../lib/confidence";
import { useI18n } from "../hooks/useI18n";
import FichePlanteModal from "./FichePlante";

interface ResultatProps {
  etat: "chargement" | "erreur" | "ok";
  donnees?: ReponseRecommandations;
  estHorsLigne?: boolean;
  dateCache?: string | null;
  onSauvegarderParcelle?: () => void;
  parcelleSauvegardee?: boolean;
}

export default function Resultat({
  etat,
  donnees,
  estHorsLigne = false,
  dateCache = null,
  onSauvegarderParcelle,
  parcelleSauvegardee = false,
}: ResultatProps) {
  const { t, langue } = useI18n();
  const [planteSelectionneeId, setPlanteSelectionneeId] = useState<string | null>(null);

  if (etat === "chargement") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="p-8 bg-white rounded-3xl border border-slate-200 text-center animate-pulse"
      >
        <p className="text-slate-600 font-semibold">{t("analyse.titre")}...</p>
      </div>
    );
  }

  if (etat === "erreur" || !donnees) {
    return (
      <div
        role="alert"
        className="p-6 bg-red-50 border border-red-200 rounded-3xl text-red-900 space-y-2"
      >
        <div className="flex items-center gap-2 font-bold text-base">
          <AlertTriangle className="w-5 h-5 text-red-700" />
          <span>Impossible d'obtenir une recommandation.</span>
        </div>
        <p className="text-sm text-slate-700">
          Vérifiez votre connexion internet ou réessayez avec un autre emplacement.
        </p>
      </div>
    );
  }

  return (
    <section aria-labelledby="resultats-titre" className="space-y-6">
      {/* Modal Fiche Plante détaillée si cliquée */}
      {planteSelectionneeId && (
        <FichePlanteModal
          planteId={planteSelectionneeId}
          onFermer={() => setPlanteSelectionneeId(null)}
        />
      )}

      {/* 1. Bandeau Hors-Ligne (Étape 8) */}
      {estHorsLigne && (
        <div
          role="status"
          className="p-4 bg-amber-500 text-white rounded-2xl shadow flex items-center justify-between gap-3 text-sm font-semibold"
        >
          <div className="flex items-center gap-2">
            <span aria-hidden="true">📡</span>
            <span>
              {t("app.horsLigne", {
                date: dateCache ? dateCache.split("T")[0] : "précédente",
              })}
            </span>
          </div>
          <span className="text-xs bg-amber-600/80 px-2.5 py-1 rounded-lg">
            Mode cache
          </span>
        </div>
      )}

      {/* 2. Bandeau Résultat Partiel (degrade === true) (Étape 6) */}
      {donnees.degrade && (
        <div
          role="status"
          className="p-4 bg-amber-50 border border-amber-300 rounded-2xl flex items-start gap-3 text-amber-900 text-xs sm:text-sm"
        >
          <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-bold block">Résultat partiel</span>
            <span>{t("resultat.degrade")}</span>
          </div>
        </div>
      )}

      {/* 3. Avertissement si diagnostic sans photo */}
      {donnees.sansPhoto && (
        <div
          role="status"
          className="p-3 bg-blue-50 border border-blue-200 rounded-2xl flex items-center gap-2 text-blue-900 text-xs"
        >
          <Info className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
          <span>{t("resultat.sansPhoto")}</span>
        </div>
      )}

      {/* 4. En-tête de section avec bouton de sauvegarde */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 id="resultats-titre" className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Sprout className="w-6 h-6 text-emerald-700" />
            <span>{t("resultat.titre")}</span>
          </h2>
          <p className="text-xs text-slate-500">
            Cultures préconisées selon l'adéquation sol, climat et calendrier cultural
          </p>
        </div>

        {onSauvegarderParcelle && (
          <button
            type="button"
            disabled={parcelleSauvegardee}
            onClick={onSauvegarderParcelle}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all min-h-[44px] ${
              parcelleSauvegardee
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : "bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm"
            }`}
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>
              {parcelleSauvegardee
                ? "Parcelle sauvegardée"
                : t("resultat.enregistrerParcelle")}
            </span>
          </button>
        )}
      </div>

      {/* 5. Cas liste vide */}
      {donnees.recommandations.length === 0 && (
        <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-2">
          <p className="text-slate-700 font-medium">{t("resultat.vide")}</p>
          <p className="text-xs text-slate-500">
            Les critères climatiques ou de sol actuels ne permettent pas d'identifier de culture optimale sans risque élevé.
          </p>
        </div>
      )}

      {/* 6. Liste des recommandations honnêtes */}
      <div className="space-y-4">
        {donnees.recommandations.map((r: Reco) => {
          const confInfo = niveauConfianceInfo(r.confiance, langue);

          return (
            <article
              key={r.plante_id}
              className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm hover:border-emerald-300 transition-all space-y-4"
            >
              {/* En-tête de la plante */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{r.nom}</h3>
                    {r.nomScientifique && (
                      <span className="text-xs italic text-slate-500">({r.nomScientifique})</span>
                    )}
                  </div>
                  {r.categorie && (
                    <span className="inline-block mt-0.5 text-xs text-emerald-800 font-medium bg-emerald-50 px-2 py-0.5 rounded-md">
                      {r.categorie}
                    </span>
                  )}
                </div>

                {/* Badge de confiance honnête : NIVEAU (faible, moyenne, élevée), jamais de faux % */}
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold tracking-wide ${confInfo.codeCouleur} shrink-0 self-start`}
                >
                  {confInfo.niveau === "elevee" && <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />}
                  {confInfo.niveau === "moyenne" && <Info className="w-3.5 h-3.5 text-blue-700" />}
                  {confInfo.niveau === "faible" && <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />}
                  <span>{confInfo.label}</span>
                </div>
              </div>

              {/* Règle de sécurité XSS : Texte brut, jamais de dangerouslySetInnerHTML */}
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t("resultat.pourquoi")}
                </span>
                <p className="text-sm text-slate-700 leading-relaxed font-normal">
                  {r.pourquoi}
                </p>
              </div>

              {/* Sources utilisées systématiquement visibles */}
              <div className="text-xs text-slate-500 bg-slate-50 p-3 rounded-2xl flex flex-wrap items-center gap-1.5">
                <span className="font-semibold text-slate-700">Sources certifiées :</span>
                <span>{r.sources_utilisees.join(" • ")}</span>
              </div>

              {/* Statut de validation par un expert */}
              {r.statut_validation === "non_valide" ? (
                <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-2xl flex items-center gap-2 text-xs text-amber-900">
                  <UserCheck className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{t("resultat.nonValide")}</span>
                </div>
              ) : (
                <div className="p-2.5 bg-emerald-50/50 rounded-xl flex items-center gap-2 text-xs text-emerald-900">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{t("resultat.valide")}</span>
                </div>
              )}

              {/* Hypothèses sanitaires / Maladies avec formulations prudentes */}
              {r.maladiesPotentielles && r.maladiesPotentielles.length > 0 && (
                <div className="p-4 bg-rose-50/60 border border-rose-200 rounded-2xl space-y-2 text-xs text-rose-950">
                  <div className="flex items-center gap-2 font-bold text-rose-900">
                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>Hypothèse de vigilance sanitaire</span>
                  </div>
                  {r.maladiesPotentielles.map((m, mIdx) => (
                    <div key={mIdx} className="space-y-1">
                      <p className="font-semibold text-slate-900">{m.nom}</p>
                      <p className="text-slate-700">{m.avertissement}</p>
                      <p className="text-emerald-900 font-medium bg-white/80 p-2 rounded-lg border border-rose-100">
                        Conseil : {m.recommandation}
                      </p>
                    </div>
                  ))}
                  <p className="text-[11px] text-rose-700 italic pt-1">
                    {t("resultat.maladieAvertissement")}
                  </p>
                </div>
              )}

              {/* Lien vers la fiche complète */}
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => setPlanteSelectionneeId(r.plante_id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-900 hover:underline transition-colors"
                >
                  <span>{t("resultat.fichePlante")}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
