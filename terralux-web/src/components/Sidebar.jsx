import { peutVoir } from "../lib";
import { useLangue } from "../lib/LanguageContext";
import "../styles/Sidebar.css";

function Sidebar({ activePage, onNavigate, role = "agriculteur", langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  const items = [
    { id: "Dashboard", vueKey: "parcours", label: t("app.titre", currentLang), icon: "⌂", alwaysShow: true },
    { id: "ParcoursAgricole", vueKey: "parcours", label: t("nav.parcours", currentLang), icon: "🌱" },
    { id: "MesParcelles", vueKey: "parcelles", label: t("nav.parcelles", currentLang), icon: "🚜" },
    { id: "AlertesAgricoles", vueKey: "alertes", label: t("nav.alertes", currentLang), icon: "⚠️" },
    { id: "VueEnvironnement", vueKey: "indicateurs", label: t("nav.environnement", currentLang), icon: "🌿" },
    { id: "VueEtat", vueKey: "rapports", label: t("nav.etat", currentLang), icon: "🏛️" },
    { id: "WeatherClimate", vueKey: "parcours", label: t("nav.meteo", currentLang), icon: "⛅" },
    { id: "HistoricalEvents", vueKey: "parcours", label: t("nav.historique", currentLang), icon: "📜" },
    { id: "GlobalExplorer", vueKey: "surveillance", label: "Global Explorer", icon: "🌍", alwaysShow: true },
    { id: "Reglages", vueKey: "reglages", label: t("nav.reglages", currentLang), icon: "⚙️", alwaysShow: true },
  ];

  const itemsVisibles = items.filter((item) => {
    if (item.alwaysShow) return true;
    return peutVoir(role, item.vueKey);
  });

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo-wrap">
          <img src="/icons/icon-192.png" alt="TerraLux-IA Logo" className="brand-logo-img" />
        </div>
        <div className="brand-text-block">
          <h2 className="brand-title">TerraLux-<span className="brand-ai">IA</span></h2>
          <span className="brand-tagline">INNOVATION • IA • CLIMAT</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <div className="menu-group">
          <h3>NAVIGATION ({role.toUpperCase()})</h3>
          {itemsVisibles.map((item) => (
            <button
              key={item.id}
              className={`menu-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <span className="status-dot"></span>
        <span className="status-text">{t("app.en_ligne", currentLang)}</span>
      </div>
    </aside>
  );
}

export default Sidebar;
