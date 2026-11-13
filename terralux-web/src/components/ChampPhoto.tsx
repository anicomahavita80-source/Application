import React, { useState, useEffect, useRef } from "react";
import { Camera, RefreshCw, AlertTriangle, CheckCircle, Info, Sparkles } from "lucide-react";
import { compresserImage } from "../photo/compresser";
import { useI18n } from "../hooks/useI18n";

interface ChampPhotoProps {
  onPhotoPrete: (photoBlob: Blob | null, apercuUrl: string | null) => void;
  onAnnuler?: () => void;
  progressionEnvoi?: number | null;
}

export default function ChampPhoto({
  onPhotoPrete,
  onAnnuler,
  progressionEnvoi = null,
}: ChampPhotoProps) {
  const { t } = useI18n();
  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [apercuUrl, setApercuUrl] = useState<string | null>(null);
  const [enCompression, setEnCompression] = useState(false);
  const [messageErreur, setMessageErreur] = useState<string>("");
  const [tailleKo, setTailleKo] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Libération mémoire de l'URL temporaire (URL.revokeObjectURL) comme exigé dans le Guide
  useEffect(() => {
    return () => {
      if (apercuUrl) {
        URL.revokeObjectURL(apercuUrl);
      }
    };
  }, [apercuUrl]);

  async function handleFichierChoisi(e: React.ChangeEvent<HTMLInputElement>) {
    const fichier = e.target.files?.[0];
    if (!fichier) return;

    setMessageErreur("");
    setEnCompression(true);

    try {
      // 1. Compression et suppression des métadonnées EXIF/GPS via canvas
      const compresse = await compresserImage(fichier, 1600, 0.8);
      setPhotoBlob(compresse);
      setTailleKo(Math.round(compresse.size / 1024));

      // 2. Création de l'URL d'aperçu temporaire
      if (apercuUrl) {
        URL.revokeObjectURL(apercuUrl);
      }
      const nouvelleUrl = URL.createObjectURL(compresse);
      setApercuUrl(nouvelleUrl);

      // Notification au parent
      onPhotoPrete(compresse, nouvelleUrl);
    } catch {
      setMessageErreur(t("photo.erreurIllisible"));
      setPhotoBlob(null);
      setApercuUrl(null);
      onPhotoPrete(null, null);
    } finally {
      setEnCompression(false);
    }
  }

  function handleRecommencer() {
    if (apercuUrl) {
      URL.revokeObjectURL(apercuUrl);
    }
    setPhotoBlob(null);
    setApercuUrl(null);
    setTailleKo(null);
    setMessageErreur("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onPhotoPrete(null, null);
  }

  function handlePasserSansPhoto() {
    handleRecommencer();
    onPhotoPrete(null, null);
    onAnnuler?.();
  }

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl">
            <Camera className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{t("photo.titre")}</h2>
            <p className="text-xs text-slate-500">
              Analyse visuelle du sol et des adventices
            </p>
          </div>
        </div>

        {photoBlob && (
          <button
            type="button"
            onClick={handleRecommencer}
            className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-slate-200 py-1.5 px-3 rounded-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t("photo.recommencer")}</span>
          </button>
        )}
      </div>

      {/* Guide de cadrage honnête & clair (exigé avant la prise de vue) */}
      {!photoBlob && (
        <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-900 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-emerald-950">
            <Info className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{t("photo.conseilsTitre")}</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-700 ml-1">
            <li>{t("photo.conseil1")}</li>
            <li>{t("photo.conseil2")}</li>
            <li className="font-semibold text-amber-900">{t("photo.conseil3")}</li>
          </ul>
        </div>
      )}

      {/* Zone de capture photo */}
      {!photoBlob && (
        <div>
          <label
            htmlFor="photo-upload-input"
            className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-300 hover:border-emerald-600 rounded-3xl cursor-pointer bg-slate-50/50 hover:bg-emerald-50/30 transition-all text-center group"
          >
            <div className="p-4 bg-white rounded-full shadow-sm text-slate-500 group-hover:text-emerald-700 group-hover:scale-105 transition-all mb-3">
              <Camera className="w-8 h-8" aria-hidden="true" />
            </div>
            <span className="text-sm font-semibold text-slate-800 group-hover:text-emerald-900">
              {t("photo.boutonPrendre")}
            </span>
            <span className="text-xs text-slate-500 mt-1">
              Caméra arrière recommandée sur mobile (JPG, PNG)
            </span>
            <input
              id="photo-upload-input"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFichierChoisi}
              className="sr-only"
            />
          </label>

          {enCompression && (
            <p role="status" className="text-xs text-emerald-700 font-medium text-center mt-3 animate-pulse flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("photo.compressionEnCours")}</span>
            </p>
          )}

          {messageErreur && (
            <div role="alert" className="mt-3 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{messageErreur}</span>
            </div>
          )}

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={handlePasserSansPhoto}
              className="text-xs text-slate-500 hover:text-slate-800 underline decoration-slate-300 hover:decoration-slate-600 transition-colors"
            >
              {t("photo.passer")}
            </button>
          </div>
        </div>
      )}

      {/* Aperçu de la photo après compression */}
      {photoBlob && apercuUrl && (
        <div className="space-y-3">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 flex items-center justify-center max-h-72">
            <img
              src={apercuUrl}
              alt={t("photo.apercu")}
              className="object-contain max-h-72 w-full"
            />
            <div className="absolute bottom-2 left-2 right-2 bg-slate-900/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-lg flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>EXIF & GPS retirés</span>
              </span>
              <span>{tailleKo ? t("photo.tailleInfo", { taille: tailleKo }) : ""}</span>
            </div>
          </div>

          {/* Barre de progression pendant l'envoi */}
          {progressionEnvoi !== null && (
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs text-slate-600 font-medium">
                <span>{t("photo.envoiEnCours", { pct: progressionEnvoi })}</span>
                <span>{progressionEnvoi}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-emerald-600 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progressionEnvoi}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
