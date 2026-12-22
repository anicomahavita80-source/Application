import { useState } from "react";
import { useAuth } from "../lib/AuthContext";
import { useLangue } from "../lib/LanguageContext";
import "../styles/AuthModal.css";

function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, authMode, setAuthMode, login, register } = useAuth();
  const { t, langue } = useLangue();

  const [selectedRole, setSelectedRole] = useState("agriculteur");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState("");

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErreur("");
    setSucces("");

    if (!email || !email.includes("@")) {
      setErreur(langue === "fr" ? "Veuillez saisir une adresse email valide." : "Please enter a valid email address.");
      return;
    }
    if (!password || password.length < 4) {
      setErreur(langue === "fr" ? "Le mot de passe doit comporter au moins 4 caractères." : "Password must be at least 4 characters long.");
      return;
    }
    if (authMode === "register" && password !== confirmPassword) {
      setErreur(langue === "fr" ? "Les mots de passe ne correspondent pas." : "Passwords do not match.");
      return;
    }

    if (authMode === "login") {
      login(email, password, selectedRole);
      setSucces(t("auth.bienvenue", langue));
      setTimeout(() => {
        closeAuthModal();
      }, 1000);
    } else {
      register(email, password, selectedRole, name);
      setSucces(langue === "fr" ? "Compte créé avec succès ! Bienvenue sur TerraLux-IA." : "Account created successfully! Welcome to TerraLux-IA.");
      setTimeout(() => {
        closeAuthModal();
      }, 1200);
    }
  };

  const roles = [
    {
      id: "agriculteur",
      title: t("auth.agri_titre", langue),
      desc: t("auth.agri_desc", langue),
      icon: "🌱",
    },
    {
      id: "etat",
      title: t("auth.etat_titre", langue),
      desc: t("auth.etat_desc", langue),
      icon: "🏛️",
    },
    {
      id: "environnement",
      title: t("auth.ong_titre", langue),
      desc: t("auth.ong_desc", langue),
      icon: "🌿",
    },
  ];

  return (
    <div className="auth-overlay" onClick={closeAuthModal} role="dialog" aria-modal="true">
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="auth-close-btn"
          onClick={closeAuthModal}
          aria-label="Fermer"
        >
          ✕
        </button>

        {/* Brand logo header with official TerraLux-IA logo */}
        <div className="auth-header-brand">
          <img src="/logo.png" alt="TerraLux-IA Logo" className="auth-brand-logo-img" />
        </div>

        <div className="auth-body-grid">
          {/* Left Column: Role selection as in mockup 1794681337853.jpg */}
          <div className="auth-roles-col">
            <h2 className="auth-col-title">{t("auth.titre", langue)}</h2>
            <div className="auth-roles-list">
              {roles.map((r) => (
                <div
                  key={r.id}
                  className={`auth-role-card ${selectedRole === r.id ? "active" : ""}`}
                  onClick={() => setSelectedRole(r.id)}
                  tabIndex={0}
                  role="button"
                  aria-pressed={selectedRole === r.id}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedRole(r.id)}
                >
                  <div className="auth-role-card-header">
                    <span className="auth-role-name">{r.title}</span>
                    {selectedRole === r.id && <span className="auth-role-check">✓</span>}
                  </div>
                  <p className="auth-role-desc">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sign in / Create an account Card */}
          <div className="auth-form-col">
            <div className="auth-card">
              <h3 className="auth-card-title">
                {authMode === "login" ? t("auth.connexion_titre", langue) : t("auth.inscription_titre", langue)}
              </h3>

              {erreur && <div className="auth-alert error" role="alert">{erreur}</div>}
              {succes && <div className="auth-alert success">{succes}</div>}

              <form onSubmit={handleSubmit} className="auth-form">
                {authMode === "register" && (
                  <div className="auth-input-group">
                    <label htmlFor="auth-name">
                      {langue === "fr" ? "Nom complet / Exploitation" : "Full Name / Organization"}
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      placeholder={langue === "fr" ? "Ex: Jean Dupont" : "Ex: John Doe"}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="auth-input-group">
                  <label htmlFor="auth-email">{t("auth.email_label", langue)}</label>
                  <input
                    id="auth-email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </div>

                <div className="auth-input-group">
                  <label htmlFor="auth-password">{t("auth.mdp_label", langue)}</label>
                  <input
                    id="auth-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete={authMode === "login" ? "current-password" : "new-password"}
                  />
                </div>

                {authMode === "register" && (
                  <div className="auth-input-group">
                    <label htmlFor="auth-password-confirm">
                      {langue === "fr" ? "Confirmer le mot de passe" : "Confirm Password"}
                    </label>
                    <input
                      id="auth-password-confirm"
                      type="password"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      autoComplete="new-password"
                    />
                  </div>
                )}

                <button type="submit" className="auth-btn-primary">
                  {authMode === "login" ? t("auth.bouton_connecter", langue) : t("auth.bouton_creer", langue)}
                </button>

                <button
                  type="button"
                  className="auth-btn-outline"
                  onClick={() => {
                    setAuthMode(authMode === "login" ? "register" : "login");
                    setErreur("");
                  }}
                >
                  {authMode === "login" ? t("auth.inscription_titre", langue) : t("auth.connexion_titre", langue)}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthModal;

