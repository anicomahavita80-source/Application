import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppHeader from "./components/AppHeader";
import LieuSelector from "./components/LieuSelector";
import ConsentModal from "./components/ConsentModal";
import ChampPhoto from "./components/ChampPhoto";
import AnalyseEnCours from "./components/AnalyseEnCours";
import Resultat from "./components/Resultat";
import FrisePasseFutur from "./components/FrisePasseFutur";
import VueAgriculteur from "./components/VueAgriculteur";
import VueEnvironnement from "./components/VueEnvironnement";
import VueEtat from "./components/VueEtat";
import Reglages from "./components/Reglages";

import { useRecommandations } from "./hooks/useRecommandations";
import { useParcelles } from "./hooks/useParcelles";
import { useI18n } from "./hooks/useI18n";
import { type Role, peutVoir } from "./lib/roles";
import type { LatLng } from "./lib/coordinates";
import { OutboxManager } from "./photo/outbox";
import { activerFauxServeur } from "./mocks/browser";
import { Sparkles, MapPin, Camera, CheckCircle2, ChevronRight, RefreshCw } from "lucide-react";

// Initialisation du faux serveur d'API (MSW) au démarrage (Étape 2)
if (typeof window !== "undefined") {
  activerFauxServeur();
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContenu() {
  const { t } = useI18n();
  const [role, setRole] = useState<Role>("agriculteur");
  const [onglet, setOnglet] = useState<string>("parcours");
  const [estEnLigne, setEstEnLigne] = useState<boolean>(() =>
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  // État du parcours d'évaluation (Étapes 0 à 6)
  const [etapeParcours, setEtapeParcours] = useState<"lieu" | "photo" | "analyse" | "resultat">("lieu");
  const [pointChoisi, setPointChoisi] = useState<LatLng | null>({ lat: -18.8792, lon: 47.5079 }); // Madagascar par défaut
  const [consentement, setConsentement] = useState<{ gps: boolean; photo: boolean }>({
    gps: false,
    photo: false,
  });
  const [modalConsentOuverte, setModalConsentOuverte] = useState(false);
  const [cibleConsentement, setCibleConsentement] = useState<"gps" | "photo">("gps");

  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [progressionUpload, setProgressionUpload] = useState<number | null>(null);
  const [parcelleSauvegardee, setParcelleSauvegardee] = useState(false);

  const {
    mutate: executerRecommandations,
    data: donneesResultat,
    isPending: analyseEnCours,
    isError: erreurAnalyse,
    estHorsLigne: resultatEstHorsLigne,
    dateCache: dateCacheResultat,
    reset: resetRecommandations,
  } = useRecommandations();

  const { ajouterParcelle } = useParcelles();

  // Écoute des changements de connexion et synchronisation automatique hors-ligne (Étape 8)
  useEffect(() => {
    const handleOnline = () => {
      setEstEnLigne(true);
      // Tentative de synchronisation de la boîte d'envoi hors-ligne
      OutboxManager.synchroniser("/v1/parcel/photo").catch(() => {});
    };
    const handleOffline = () => setEstEnLigne(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Gestion du consentement
  const handleValiderConsentement = (nouveauConsent: { gps: boolean; photo: boolean }) => {
    setConsentement(nouveauConsent);
    setModalConsentOuverte(false);
  };

  // Passage à l'étape Photo
  const handleValiderLieu = (point: LatLng) => {
    setPointChoisi(point);
    setEtapeParcours("photo");
  };

  // Déclenchement de l'analyse
  const handleLancerAnalyse = (avecPhoto: boolean) => {
    if (!pointChoisi) return;

    setEtapeParcours("analyse");
    setParcelleSauvegardee(false);

    executerRecommandations(
      { point: pointChoisi, avecPhoto },
      {
        onSuccess: () => {
          setEtapeParcours("resultat");
        },
        onError: () => {
          setEtapeParcours("resultat");
        },
      }
    );
  };

  // Annuler analyse en cours
  const handleAnnulerAnalyse = () => {
    resetRecommandations();
    setEtapeParcours("photo");
  };

  // Sauvegarde de la parcelle analysée
  const handleSauvegarderParcelle = () => {
    if (!pointChoisi || !donneesResultat) return;
    const nomParcelle = prompt(
      "Donnez un nom à cette parcelle pour la retrouver facilement :",
      `Parcelle ${pointChoisi.lat.toFixed(3)}, ${pointChoisi.lon.toFixed(3)}`
    );
    if (nomParcelle) {
      ajouterParcelle(nomParcelle, pointChoisi, donneesResultat, photoUrl || undefined);
      setParcelleSauvegardee(true);
    }
  };

  // Redémarrer un diagnostic vierge
  const handleRecommencerDiagnostic = () => {
    resetRecommandations();
    setPhotoBlob(null);
    setPhotoUrl(null);
    setProgressionUpload(null);
    setParcelleSauvegardee(false);
    setEtapeParcours("lieu");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* En-tête globale avec rôles, langue et simulation */}
      <AppHeader
        roleActuel={role}
        onChangerRole={(nouveauRole) => {
          setRole(nouveauRole);
          // Redirection automatique si le nouvel onglet n'est pas autorisé
          if (onglet === "etat" && !peutVoir(nouveauRole, "rapports")) {
            setOnglet("parcours");
          }
          if (onglet === "environnement" && !peutVoir(nouveauRole, "indicateurs")) {
            setOnglet("parcours");
          }
        }}
        ongletActuel={onglet}
        onChangerOnglet={setOnglet}
        estEnLigne={estEnLigne}
        onSimulerChangementMode={() => {
          if (etapeParcours === "resultat" && pointChoisi) {
            executerRecommandations({ point: pointChoisi, avecPhoto: !!photoBlob });
          }
        }}
      />

      {/* Modal de consentement vie privée (Étape 4) */}
      <ConsentModal
        ouvert={modalConsentOuverte}
        onValider={handleValiderConsentement}
        onAnnuler={() => setModalConsentOuverte(false)}
      />

      {/* Contenu principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* ===================== ONGLET 1 : PARCOURS DIAGNOSTIC ===================== */}
        {onglet === "parcours" && (
          <div className="space-y-8">
            {/* Indicateur d'étapes (Stepper) */}
            <nav aria-label="Progression du diagnostic" className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
              <ol className="flex items-center justify-between sm:justify-center gap-2 sm:gap-8 text-xs sm:text-sm font-semibold">
                <li className={`flex items-center gap-2 ${etapeParcours === "lieu" ? "text-emerald-700" : "text-slate-500"}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${etapeParcours === "lieu" ? "bg-emerald-700 text-white" : "bg-slate-100"}`}>
                    1
                  </span>
                  <span className="hidden sm:inline">{t("lieu.titre")}</span>
                </li>

                <ChevronRight className="w-4 h-4 text-slate-300" aria-hidden="true" />

                <li className={`flex items-center gap-2 ${etapeParcours === "photo" ? "text-emerald-700" : "text-slate-500"}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${etapeParcours === "photo" ? "bg-emerald-700 text-white" : "bg-slate-100"}`}>
                    2
                  </span>
                  <span className="hidden sm:inline">{t("photo.titre")}</span>
                </li>

                <ChevronRight className="w-4 h-4 text-slate-300" aria-hidden="true" />

                <li className={`flex items-center gap-2 ${etapeParcours === "analyse" || etapeParcours === "resultat" ? "text-emerald-700" : "text-slate-500"}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${etapeParcours === "resultat" ? "bg-emerald-700 text-white" : "bg-slate-100"}`}>
                    3
                  </span>
                  <span className="hidden sm:inline">{t("resultat.titre")}</span>
                </li>
              </ol>
            </nav>

            {/* Étape 1 : Choix du lieu */}
            {etapeParcours === "lieu" && (
              <LieuSelector
                pointSelectionne={pointChoisi}
                onValiderPoint={handleValiderLieu}
                aConsentementGps={consentement.gps}
                onDemanderConsentementGps={() => {
                  setCibleConsentement("gps");
                  setModalConsentOuverte(true);
                }}
              />
            )}

            {/* Étape 2 : Photo de la parcelle */}
            {etapeParcours === "photo" && (
              <div className="space-y-6">
                <ChampPhoto
                  onPhotoPrete={(blob, url) => {
                    setPhotoBlob(blob);
                    setPhotoUrl(url);
                  }}
                  onAnnuler={() => handleLancerAnalyse(false)}
                  progressionEnvoi={progressionUpload}
                />

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setEtapeParcours("lieu")}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    {t("app.retour")}
                  </button>

                  <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => handleLancerAnalyse(false)}
                      className="w-full sm:w-auto px-5 py-3 rounded-xl border border-emerald-600 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 text-xs sm:text-sm font-semibold transition-colors"
                    >
                      {t("photo.passer")}
                    </button>

                    <button
                      type="button"
                      disabled={!photoBlob}
                      onClick={() => handleLancerAnalyse(true)}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Analyser avec photo</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Étape 3 : Analyse en cours */}
            {etapeParcours === "analyse" && (
              <AnalyseEnCours
                onAnnuler={handleAnnulerAnalyse}
                avecPhoto={!!photoBlob}
              />
            )}

            {/* Étape 4 : Résultats complets et honnêtes */}
            {etapeParcours === "resultat" && pointChoisi && (
              <div className="space-y-8">
                {/* Barre d'action supérieure */}
                <div className="flex items-center justify-between bg-white p-4 rounded-3xl border border-slate-200">
                  <span className="text-xs text-slate-600 font-medium">
                    Diagnostic pour Lat {pointChoisi.lat.toFixed(4)}, Lon {pointChoisi.lon.toFixed(4)}
                  </span>
                  <button
                    type="button"
                    onClick={handleRecommencerDiagnostic}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Nouveau calcul</span>
                  </button>
                </div>

                {/* Écran de résultats avec gestion de tous les états */}
                <Resultat
                  etat={erreurAnalyse ? "erreur" : "ok"}
                  donnees={donneesResultat}
                  estHorsLigne={resultatEstHorsLigne}
                  dateCache={dateCacheResultat}
                  onSauvegarderParcelle={handleSauvegarderParcelle}
                  parcelleSauvegardee={parcelleSauvegardee}
                />

                {/* Frise passée et projections futures avec zone d'incertitude */}
                <FrisePasseFutur
                  lat={pointChoisi.lat}
                  lon={pointChoisi.lon}
                />
              </div>
            )}
          </div>
        )}

        {/* ===================== ONGLET 2 : VUE AGRICULTEUR & ALERTES ===================== */}
        {onglet === "parcelles" && (
          <VueAgriculteur
            onNouveauDiagnostic={() => {
              handleRecommencerDiagnostic();
              setOnglet("parcours");
            }}
          />
        )}

        {/* ===================== ONGLET 3 : VUE ENVIRONNEMENT (P3) ===================== */}
        {onglet === "environnement" && (
          peutVoir(role, "indicateurs") ? (
            <VueEnvironnement />
          ) : (
            <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center text-slate-600 text-sm">
              {t("role.accesRefuse")}
            </div>
          )
        )}

        {/* ===================== ONGLET 4 : VUE ÉTAT (P3) ===================== */}
        {onglet === "etat" && (
          peutVoir(role, "rapports") ? (
            <VueEtat />
          ) : (
            <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center text-slate-600 text-sm">
              {t("role.accesRefuse")}
            </div>
          )
        )}

        {/* ===================== ONGLET 5 : RÉGLAGES & CONFIDENTIALITÉ ===================== */}
        {onglet === "reglages" && <Reglages />}
      </main>

      {/* Pied de page accessible */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            TerraLux AI • Développeur 4 (Frontend et mobile) • Conçu pour connexion faible
          </p>
          <p className="text-[11px] text-slate-400">
            Données NASA POWER, SoilGrids, MODIS • Respect strict de la vie privée RGPD
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContenu />
    </QueryClientProvider>
  );
}
