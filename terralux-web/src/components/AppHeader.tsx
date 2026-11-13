import { Sprout, Wifi, WifiOff, Globe, Shield, RefreshCw } from "lucide-react";
import { useI18n } from "../hooks/useI18n";
import { LANGUES, type Langue } from "../lib/i18n";
import { ROLES_CONFIG, type Role, peutVoir } from "../lib/roles";
import { getModeSimulation, setModeSimulation, type ModeSimulation } from "../mocks/handlers";

interface AppHeaderProps {
  roleActuel: Role;
  onChangerRole: (r: Role) => void;
  ongletActuel: string;
  onChangerOnglet: (onglet: string) => void;
  estEnLigne: boolean;
  onSimulerChangementMode?: () => void;
}

export default function AppHeader({
  roleActuel,
  onChangerRole,
  ongletActuel,
  onChangerOnglet,
  estEnLigne,
  onSimulerChangementMode,
}: AppHeaderProps) {
  const { t, langue, setLangue } = useI18n();
  const modeSimu = getModeSimulation();

  const handleChangerModeSimu = (nouveauMode: ModeSimulation) => {
    setModeSimulation(nouveauMode);
    onSimulerChangementMode?.();
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-[1100] shadow-sm">
      {/* Barre supérieure : Logo, rôles, langue, statut réseau & simulation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Logo et titre */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-sm">
            <Sprout className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black tracking-tight text-slate-900 leading-none">
                {t("app.titre")}
              </h1>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                PWA
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              {t("app.sousTitre")}
            </p>
          </div>
        </div>

        {/* Contrôles droits : Statut réseau, simulation faux-serveur, sélecteur de rôle & langue */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
          {/* Badge état du réseau */}
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full font-semibold border ${
              estEnLigne
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-amber-100 text-amber-900 border-amber-300 animate-pulse"
            }`}
            role="status"
          >
            {estEnLigne ? (
              <>
                <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden md:inline">{t("app.enLigne")}</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5 text-amber-700" />
                <span>{t("app.horsLigneCourt")}</span>
              </>
            )}
          </div>

          {/* Simulateur Faux Serveur MSW (Étape 2 & 6) */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold px-1.5 hidden lg:inline">
              Mock MSW :
            </span>
            <select
              value={modeSimu}
              onChange={(e) => handleChangerModeSimu(e.target.value as ModeSimulation)}
              aria-label="Mode de simulation du faux serveur"
              className="bg-transparent text-[11px] font-medium text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="normal">Normal (Madagascar / Europe)</option>
              <option value="degrade">Partiel (Dégradé)</option>
              <option value="vide">Liste vide</option>
              <option value="erreur">Erreur serveur (500)</option>
              <option value="lent">Réseau lent (3,5s)</option>
            </select>
          </div>

          {/* Sélecteur de rôle (Étape 7 : peutVoir) */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <Shield className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <select
              value={roleActuel}
              onChange={(e) => onChangerRole(e.target.value as Role)}
              aria-label="Profil utilisateur"
              className="bg-transparent text-[11px] font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              {ROLES_CONFIG.map((r) => (
                <option key={r.id} value={r.id}>
                  {langue === "en" ? r.labelEn : langue === "mg" ? r.labelMg : r.labelFr}
                </option>
              ))}
            </select>
          </div>

          {/* Sélecteur de langue */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
            <Globe className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <select
              value={langue}
              onChange={(e) => setLangue(e.target.value as Langue)}
              aria-label="Langue"
              className="bg-transparent text-[11px] font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              {LANGUES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.flag} {l.code.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Barre de navigation principale avec gestion des permissions par rôle */}
      <nav aria-label="Navigation principale" className="bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex overflow-x-auto gap-2 py-1.5 scrollbar-none">
          {/* 1. Nouveau diagnostic (Accessible Agriculteur) */}
          {peutVoir(roleActuel, "recommandations") && (
            <button
              type="button"
              onClick={() => onChangerOnglet("parcours")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                ongletActuel === "parcours"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              {t("nav.parcours")}
            </button>
          )}

          {/* 2. Mes parcelles et alertes (Agriculteur) */}
          {peutVoir(roleActuel, "parcelles") && (
            <button
              type="button"
              onClick={() => onChangerOnglet("parcelles")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                ongletActuel === "parcelles"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              {t("nav.parcelles")} & {t("nav.alertes")}
            </button>
          )}

          {/* 3. Vue Environnement (peutVoir : indicateurs / foyers) */}
          {peutVoir(roleActuel, "indicateurs") && (
            <button
              type="button"
              onClick={() => onChangerOnglet("environnement")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                ongletActuel === "environnement"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              {t("nav.environnement")}
            </button>
          )}

          {/* 4. Vue État (peutVoir : rapports) */}
          {peutVoir(roleActuel, "rapports") && (
            <button
              type="button"
              onClick={() => onChangerOnglet("etat")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                ongletActuel === "etat"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              {t("nav.etat")}
            </button>
          )}

          {/* 5. Réglages (Tous rôles) */}
          <button
            type="button"
            onClick={() => onChangerOnglet("reglages")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
              ongletActuel === "reglages"
                ? "bg-emerald-700 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            {t("nav.reglages")}
          </button>
        </div>
      </nav>
    </header>
  );
}
