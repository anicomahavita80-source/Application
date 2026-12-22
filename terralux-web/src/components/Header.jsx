import { useLangue } from "../lib/LanguageContext";
import { useAuth } from "../lib/AuthContext";
import "../styles/Header.css";

function Header({
  pageTitle = "TerraLux AI",
  langue: propLangue,
  onChangerLangue: propOnChangerLangue,
  role: propRole,
  onChangerRole: propOnChangerRole,
  estEnLigne = true,
}) {
  const { langue: ctxLangue, setLangue, langues, t } = useLangue();
  const { user, role: ctxRole, setRole, openAuthModal, logout } = useAuth();

  const currentLang = propLangue || ctxLangue;
  const handleLangChange = (newLang) => {
    if (propOnChangerLangue) propOnChangerLangue(newLang);
    setLangue(newLang);
  };

  const currentRole = propRole || ctxRole;
  const handleRoleChange = (newRole) => {
    if (propOnChangerRole) propOnChangerRole(newRole);
    setRole(newRole);
  };

  return (
    <header className="app-header">
      {/* Mobile adaptive logo header */}
      <div className="mobile-header-brand">
        <img
          src="/logo.png"
          alt="TerraLux-IA Logo Mobile"
          className="mobile-brand-logo"
        />
      </div>

      <div className="header-title">
        <h1>{pageTitle}</h1>
        <p className="header-subtitle">
          {t("app.sous_titre", currentLang)}{" "}
          {!estEnLigne && (
            <span className="badge-offline">● {t("app.hors_ligne", currentLang)}</span>
          )}
          {estEnLigne && (
            <span className="badge-online">● {t("app.en_ligne", currentLang)}</span>
          )}
        </p>
      </div>

      <div className="header-actions">
        {/* Role Selector */}
        <div className="header-control-group">
          <label htmlFor="select-role" className="control-label">
            {t("app.role", currentLang)} :
          </label>
          <select
            id="select-role"
            value={currentRole}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="header-select role-select"
          >
            <option value="agriculteur">👨‍🌾 {t("auth.agri_titre", currentLang)}</option>
            <option value="environnement">🌿 {t("auth.ong_titre", currentLang)}</option>
            <option value="etat">🏛️ {t("auth.etat_titre", currentLang)}</option>
          </select>
        </div>

        {/* 10+ Multi-Language Selector */}
        <div className="header-control-group">
          <label htmlFor="select-langue" className="control-label">
            {t("app.langue", currentLang)} :
          </label>
          <select
            id="select-langue"
            value={currentLang}
            onChange={(e) => handleLangChange(e.target.value)}
            className="header-select lang-select"
            aria-label={t("settings.langue", currentLang)}
          >
            {langues.map((l) => (
              <option key={l.code} value={l.code}>
                {l.flag} {l.native} ({l.code.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        {/* Login / User Account Creation Button */}
        {user && user.isAuthenticated ? (
          <div className="user-profile-widget">
            <div
              className="user-avatar"
              style={{
                background:
                  currentRole === "agriculteur"
                    ? "#2ee59d"
                    : currentRole === "environnement"
                    ? "#38bdf8"
                    : "#a855f7",
              }}
            >
              {user.name ? user.name[0].toUpperCase() : "U"}
            </div>
            <div className="user-profile-details">
              <span className="user-name">{user.name || user.email.split("@")[0]}</span>
              <span className="user-role-badge">{currentRole}</span>
            </div>
            <button
              type="button"
              className="btn-header-logout"
              onClick={logout}
              title={t("settings.deconnexion", currentLang)}
            >
              ↪
            </button>
          </div>
        ) : (
          <div className="header-auth-buttons">
            <button
              type="button"
              className="btn-header-login"
              onClick={() => openAuthModal("login")}
            >
              {t("app.connexion", currentLang)}
            </button>
            <button
              type="button"
              className="btn-header-register"
              onClick={() => openAuthModal("register")}
            >
              {t("app.inscription", currentLang)}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
