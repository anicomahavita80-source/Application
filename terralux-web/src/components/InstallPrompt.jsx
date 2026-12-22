import { useState, useEffect } from "react";
import { useLangue } from "../lib/LanguageContext";
import "../styles/InstallPrompt.css";

export default function InstallPrompt() {
  const { t, langue } = useLangue();
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if running as standalone PWA
    const isStandalone = 
      window.matchMedia("(display-mode: standalone)").matches || 
      window.navigator.standalone === true;

    if (isStandalone) {
      setIsInstalled(true);
      return;
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // If user hasn't dismissed it in this browser session
      if (!sessionStorage.getItem("terralux_pwa_dismissed")) {
        setIsVisible(true);
      }
    };

    const handleAppInstalled = () => {
      setIsVisible(false);
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // In case user clicked from iOS or manual instruction
      alert(
        langue === "fr"
          ? "Pour installer sur Android : Ouvrez le menu de Chrome (⋮) puis touchez 'Ajouter à l'écran d'accueil' ou 'Installer l'application'."
          : "To install on Android: Open Chrome menu (⋮) and tap 'Add to Home screen' or 'Install app'."
      );
      return;
    }

    try {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === "accepted") {
        setIsVisible(false);
      }
    } catch (err) {
      console.warn("PWA prompt error:", err);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setIsVisible(false);
    setIsDismissed(true);
    sessionStorage.setItem("terralux_pwa_dismissed", "true");
  };

  if (isInstalled || !isVisible || isDismissed) {
    return null;
  }

  return (
    <aside className="pwa-install-banner" aria-label="Installation de l'application">
      <div className="pwa-banner-main">
        <div className="pwa-logo-box">
          <img src="/icons/icon-192.png" alt="TerraLux-IA Logo" className="pwa-logo-img" />
        </div>
        <div className="pwa-banner-info">
          <h4 className="pwa-banner-title">
            {langue === "fr" 
              ? "Installer TerraLux-IA sur Android" 
              : "Install TerraLux-IA on Android"}
          </h4>
          <p className="pwa-banner-desc">
            {langue === "fr"
              ? "Disponible hors-ligne, fluide et rapide directement sur votre écran d'accueil."
              : "Works offline, fast & smooth right from your mobile home screen."}
          </p>
        </div>
      </div>

      <div className="pwa-banner-actions">
        <button
          type="button"
          className="pwa-btn-install"
          onClick={handleInstallClick}
        >
          📲 {langue === "fr" ? "Installer" : "Install"}
        </button>
        <button
          type="button"
          className="pwa-btn-close"
          onClick={handleDismiss}
          aria-label="Fermer la bannière"
        >
          ✕
        </button>
      </div>
    </aside>
  );
}
