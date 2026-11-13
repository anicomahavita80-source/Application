import { useState } from "react";
import {
  Settings,
  Languages,
  Database,
  Trash2,
  Bell,
  Smartphone,
  MessageSquare,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  UploadCloud,
} from "lucide-react";
import { useI18n } from "../hooks/useI18n";
import { LANGUES, type Langue } from "../lib/i18n";
import { OutboxManager, type EnvoiEnAttente } from "../photo/outbox";
import { stockageParDefaut } from "../lib/cache";
import { useParcelles } from "../hooks/useParcelles";

export default function Reglages() {
  const { t, langue, setLangue } = useI18n();
  const { supprimerToutesDonnees } = useParcelles();

  const [fileAttente, setFileAttente] = useState<EnvoiEnAttente[]>(() =>
    OutboxManager.getFileAttente()
  );
  const [enSync, setEnSync] = useState(false);
  const [message, setMessage] = useState<string>("");

  // Préférences notifications (Étape 11 : l'utilisateur choisit ce qu'il reçoit et peut se désinscrire)
  const [notifPush, setNotifPush] = useState(true);
  const [notifSms, setNotifSms] = useState(false);
  const [notifWhatsapp, setNotifWhatsapp] = useState(false);

  const handleViderCache = async () => {
    await stockageParDefaut.viderTout();
    setMessage("Cache hors-ligne vidé avec succès.");
    setTimeout(() => setMessage(""), 3500);
  };

  const handleSynchroniserOutbox = async () => {
    setEnSync(true);
    setMessage("");
    try {
      const res = await OutboxManager.synchroniser("/v1/parcel/photo");
      setFileAttente(OutboxManager.getFileAttente());
      setMessage(`Synchronisation terminée : ${res.reussis} envoyés, ${res.echecs} échecs.`);
    } catch {
      setMessage("Erreur lors de la synchronisation de la file d'attente.");
    } finally {
      setEnSync(false);
      setTimeout(() => setMessage(""), 4000);
    }
  };

  const handleSuppressionTotale = () => {
    if (
      window.confirm(
        "Êtes-vous certain de vouloir supprimer toutes vos parcelles, l'historique et les données locales ? Cette action est irréversible (conformité RGPD)."
      )
    ) {
      supprimerToutesDonnees();
      OutboxManager.viderFile();
      stockageParDefaut.viderTout();
      setFileAttente([]);
      setMessage("Toutes vos données locales ont été définitivement effacées.");
      setTimeout(() => setMessage(""), 4000);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* En-tête */}
      <div className="flex items-center gap-2.5">
        <div className="p-2.5 bg-slate-100 text-slate-700 rounded-xl">
          <Settings className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">{t("reglages.titre")}</h2>
          <p className="text-xs text-slate-500">
            Préférences de l'application, gestion du cache et confidentialité des données
          </p>
        </div>
      </div>

      {message && (
        <div
          role="status"
          className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs flex items-center gap-2"
        >
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {/* 1. Sélection de la Langue */}
      <section aria-labelledby="langue-titre" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-slate-900">
          <Languages className="w-5 h-5 text-emerald-700" />
          <h3 id="langue-titre" className="text-base font-bold">{t("reglages.langue")}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {LANGUES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLangue(l.code as Langue)}
              className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                langue === l.code
                  ? "border-emerald-600 bg-emerald-50/50 text-emerald-950 font-bold ring-2 ring-emerald-500/20"
                  : "border-slate-200 hover:border-slate-300 text-slate-700"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{l.flag}</span>
                <span className="text-sm">{l.label}</span>
              </div>
              {langue === l.code && <CheckCircle className="w-4 h-4 text-emerald-600" />}
            </button>
          ))}
        </div>
      </section>

      {/* 2. File d'attente hors-ligne & Cache */}
      <section aria-labelledby="cache-titre" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-slate-900">
          <Database className="w-5 h-5 text-emerald-700" />
          <h3 id="cache-titre" className="text-base font-bold">{t("reglages.cache")}</h3>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Pour fonctionner sur le terrain sans réseau, TerraLux AI garde en cache local vos dernières recommandations et met en attente les photos prises hors connexion.
        </p>

        {/* File d'attente de photos */}
        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <UploadCloud className="w-4 h-4 text-slate-600" />
              <span>{t("reglages.fileAttente")} ({fileAttente.length})</span>
            </span>

            {fileAttente.length > 0 && (
              <button
                type="button"
                disabled={enSync}
                onClick={handleSynchroniserOutbox}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-700 text-white hover:bg-emerald-800 disabled:opacity-50 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${enSync ? "animate-spin" : ""}`} />
                <span>Synchroniser maintenant</span>
              </button>
            )}
          </div>

          {fileAttente.length === 0 ? (
            <p className="text-xs text-slate-400">Aucun envoi en attente. Tout est synchronisé.</p>
          ) : (
            <ul className="space-y-1 text-xs text-slate-600">
              {fileAttente.map((item) => (
                <li key={item.id} className="flex items-center justify-between py-1 border-b border-slate-200/50">
                  <span>
                    Photo parcelle (Lat {item.lat.toFixed(3)}, Lon {item.lon.toFixed(3)})
                  </span>
                  <span className="text-slate-400">{new Date(item.dateCreation).toLocaleTimeString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pt-1 flex gap-2">
          <button
            type="button"
            onClick={handleViderCache}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            {t("reglages.viderCache")}
          </button>
        </div>
      </section>

      {/* 3. Préférences de notifications et désinscription */}
      <section aria-labelledby="notif-titre" className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-slate-900">
          <Bell className="w-5 h-5 text-emerald-700" />
          <h3 id="notif-titre" className="text-base font-bold">{t("reglages.notifications")}</h3>
        </div>

        <p className="text-xs text-slate-500">
          Choisissez les canaux par lesquels vous souhaitez recevoir les alertes de semis, cyclone ou sécheresse. Vous pouvez vous désinscrire à tout moment.
        </p>

        <div className="space-y-3">
          <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-emerald-600" />
              <div>
                <span className="text-xs font-semibold text-slate-900 block">{t("reglages.notifPush")}</span>
                <span className="text-[11px] text-slate-500">Notifications visuelles sur votre navigateur</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={notifPush}
              onChange={(e) => setNotifPush(e.target.checked)}
              className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <Smartphone className="w-4 h-4 text-blue-600" />
              <div>
                <span className="text-xs font-semibold text-slate-900 block">{t("reglages.notifSms")}</span>
                <span className="text-[11px] text-slate-500">En cas d'alerte météo critique sans internet</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={notifSms}
              onChange={(e) => setNotifSms(e.target.checked)}
              className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 bg-slate-50 cursor-pointer">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <div>
                <span className="text-xs font-semibold text-slate-900 block">{t("reglages.notifWhatsapp")}</span>
                <span className="text-[11px] text-slate-500">Bulletin hebdomadaire conseils de culture</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={notifWhatsapp}
              onChange={(e) => setNotifWhatsapp(e.target.checked)}
              className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500"
            />
          </label>
        </div>
      </section>

      {/* 4. RGPD : Suppression totale des données */}
      <section aria-labelledby="rgpd-titre" className="bg-rose-50/60 rounded-3xl p-6 border border-rose-200 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-rose-900">
          <Trash2 className="w-5 h-5 text-rose-700" />
          <h3 id="rgpd-titre" className="text-base font-bold">Droit à l'oubli et conformité RGPD</h3>
        </div>

        <div className="flex items-start gap-2 text-xs text-rose-800">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Conformément au règlement général sur la protection des données, vous pouvez effacer immédiatement et définitivement toutes les parcelles, photos, caches et consentements stockés sur cet appareil.
          </span>
        </div>

        <button
          type="button"
          onClick={handleSuppressionTotale}
          className="px-4 py-2.5 bg-rose-700 hover:bg-rose-800 text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          <span>{t("reglages.suppressionTotale")}</span>
        </button>
      </section>
    </div>
  );
}
