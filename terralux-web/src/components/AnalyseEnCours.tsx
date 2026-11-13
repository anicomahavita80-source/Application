import { Loader2, XCircle, Database, Satellite, Sprout } from "lucide-react";
import { useI18n } from "../hooks/useI18n";

interface AnalyseEnCoursProps {
  onAnnuler: () => void;
  avecPhoto?: boolean;
}

export default function AnalyseEnCours({ onAnnuler, avecPhoto = false }: AnalyseEnCoursProps) {
  const { t } = useI18n();

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm text-center max-w-xl mx-auto space-y-6"
    >
      <div className="relative inline-flex items-center justify-center">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center animate-pulse">
          <Loader2 className="w-10 h-10 text-emerald-700 animate-spin" aria-hidden="true" />
        </div>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">{t("analyse.titre")}</h2>
        <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
          {t("analyse.description")}
        </p>
      </div>

      {/* Étapes en cours visuelles */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left space-y-3 text-xs text-slate-600">
        <div className="flex items-center gap-2.5 text-emerald-800 font-medium">
          <Satellite className="w-4 h-4 text-emerald-600 animate-bounce" />
          <span>Interrogation NASA POWER & séries temporelles IMERG...</span>
        </div>
        <div className="flex items-center gap-2.5 text-emerald-800 font-medium">
          <Database className="w-4 h-4 text-emerald-600" />
          <span>Extraction des propriétés du sol SoilGrids & normales climatiques...</span>
        </div>
        {avecPhoto && (
          <div className="flex items-center gap-2.5 text-emerald-800 font-medium">
            <Sprout className="w-4 h-4 text-emerald-600" />
            <span>Classification agronomique et contrôle sanitaire de la photo...</span>
          </div>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={onAnnuler}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 min-h-[44px]"
        >
          <XCircle className="w-4 h-4 text-slate-500" />
          <span>{t("analyse.annuler")}</span>
        </button>
      </div>
    </div>
  );
}
