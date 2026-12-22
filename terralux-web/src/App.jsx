import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import ChatAssistant from "./components/ChatAssistant.jsx";
import AuthModal from "./components/AuthModal.jsx";
import InstallPrompt from "./components/InstallPrompt.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ParcoursAgricole from "./pages/ParcoursAgricole.jsx";
import MesParcelles from "./pages/MesParcelles.jsx";
import AlertesAgricoles from "./pages/AlertesAgricoles.jsx";
import VueEnvironnement from "./pages/VueEnvironnement.jsx";
import VueEtat from "./pages/VueEtat.jsx";
import Reglages from "./pages/Reglages.jsx";
import GlobalExplorer from "./pages/GlobalExplorer.jsx";
import InteractiveMap from "./pages/InteractiveMap.jsx";
import WeatherClimate from "./pages/WeatherClimate.jsx";
import CropRotation from "./pages/CropRotation.jsx";
import RiskAnalysis from "./pages/RiskAnalysis.jsx";
import SatelliteMonitoring from "./pages/SatelliteMonitoring.jsx";
import SoilHealth from "./pages/SoilHealth.jsx";
import HistoricalEvents from "./pages/HistoricalEvents.jsx";
import { useOfflineQueue } from "./hooks/useOfflineQueue";
import { LanguageProvider, useLangue } from "./lib/LanguageContext";
import { AuthProvider, useAuth } from "./lib/AuthContext";
import "./App.css";

function MainApp() {
  const [activePage, setActivePage] = useState("Dashboard");
  const { langue, setLangue, t } = useLangue();
  const { role, setRole } = useAuth();
  const { estEnLigne } = useOfflineQueue();

  const pageTitles = {
    Dashboard: t("app.titre", langue),
    ParcoursAgricole: t("nav.parcours", langue),
    MesParcelles: t("nav.parcelles", langue),
    AlertesAgricoles: t("nav.alertes", langue),
    VueEnvironnement: t("nav.environnement", langue),
    VueEtat: t("nav.etat", langue),
    GlobalExplorer: "Global Explorer",
    InteractiveMap: "Carte Interactive",
    WeatherClimate: t("nav.meteo", langue),
    SoilHealth: "Santé des Sols",
    CropRotation: "Rotation des Cultures",
    SatelliteMonitoring: "Surveillance Satellitaire",
    RiskAnalysis: "Analyse des Risques",
    Recommendations: t("nav.parcours", langue),
    HistoricalEvents: t("nav.historique", langue),
    Reglages: t("nav.reglages", langue),
  };

  const renderActivePage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard onNavigate={setActivePage} langue={langue} role={role} />;
      case "ParcoursAgricole":
      case "Recommendations":
        return <ParcoursAgricole langue={langue} />;
      case "MesParcelles":
        return <MesParcelles langue={langue} />;
      case "AlertesAgricoles":
        return <AlertesAgricoles langue={langue} />;
      case "VueEnvironnement":
        return <VueEnvironnement langue={langue} />;
      case "VueEtat":
        return <VueEtat langue={langue} />;
      case "GlobalExplorer":
        return <GlobalExplorer langue={langue} />;
      case "InteractiveMap":
        return <InteractiveMap langue={langue} />;
      case "WeatherClimate":
        return <WeatherClimate langue={langue} />;
      case "CropRotation":
        return <CropRotation langue={langue} />;
      case "RiskAnalysis":
        return <RiskAnalysis langue={langue} />;
      case "SatelliteMonitoring":
        return <SatelliteMonitoring langue={langue} />;
      case "SoilHealth":
        return <SoilHealth langue={langue} />;
      case "HistoricalEvents":
        return <HistoricalEvents langue={langue} />;
      case "Reglages":
        return <Reglages langue={langue} onChangerLangue={setLangue} />;
      default:
        return <Dashboard onNavigate={setActivePage} langue={langue} role={role} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        role={role}
        langue={langue}
      />

      <main className="app-main">
        <Header 
          pageTitle={pageTitles[activePage] || "TerraLux AI"} 
          langue={langue}
          onChangerLangue={setLangue}
          role={role}
          onChangerRole={setRole}
          estEnLigne={estEnLigne}
        />

        <div className="page-content">
          {/* Android PWA Install banner */}
          <InstallPrompt />
          
          {renderActivePage()}
        </div>
      </main>

      {/* Mobile Bottom Navigation from screenshot 1794681326202.jpg */}
      <nav className="mobile-bottom-nav" aria-label="Navigation mobile">
        <button
          type="button"
          className={`mobile-nav-item ${activePage === "Dashboard" ? "active" : ""}`}
          onClick={() => setActivePage("Dashboard")}
        >
          <span className="mobile-nav-icon">🗺️</span>
          <span>{t("nav.carte", langue) || "Map"}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${activePage === "MesParcelles" ? "active" : ""}`}
          onClick={() => setActivePage("MesParcelles")}
        >
          <span className="mobile-nav-icon">🚜</span>
          <span>{t("nav.parcelles", langue) || "Parcels"}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${activePage === "AlertesAgricoles" ? "active" : ""}`}
          onClick={() => setActivePage("AlertesAgricoles")}
        >
          <span className="mobile-nav-icon">⚠️</span>
          <span>{t("nav.alertes", langue) || "Alerts"}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-item ${activePage === "Reglages" ? "active" : ""}`}
          onClick={() => setActivePage("Reglages")}
        >
          <span className="mobile-nav-icon">⚙️</span>
          <span>{t("nav.profil", langue) || "Profile"}</span>
        </button>
      </nav>

      <ChatAssistant />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </LanguageProvider>
  );
}
