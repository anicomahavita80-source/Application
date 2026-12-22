import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { AuthProvider, useAuth } from "../lib/AuthContext";
import { LanguageProvider } from "../lib/LanguageContext";
import AuthModal from "../components/AuthModal";

function TestAuthWrapper() {
  const { openAuthModal } = useAuth();
  return (
    <div>
      <button onClick={() => openAuthModal("login")}>Ouvrir Login</button>
      <AuthModal />
    </div>
  );
}

describe("AuthModal & Création de compte", () => {
  it("Ouvre la modale et permet de basculer entre Connexion et Inscription", () => {
    render(
      <LanguageProvider>
        <AuthProvider>
          <TestAuthWrapper />
        </AuthProvider>
      </LanguageProvider>
    );

    // Initialement la modale est fermée
    expect(screen.queryByRole("dialog")).toBeNull();

    // Cliquer pour ouvrir
    fireEvent.click(screen.getByText("Ouvrir Login"));
    expect(screen.getByRole("dialog")).toBeTruthy();

    // Vérifier les 3 options de profil utilisateur (Farmer, Government, Environmental organization)
    expect(screen.getByText("Agriculteur")).toBeTruthy();
    expect(screen.getByText("Gouvernement")).toBeTruthy();
    expect(screen.getByText("Organisation environnementale")).toBeTruthy();

    // Champs de saisie
    const emailInput = screen.getByLabelText(/email/i);
    const passInput = screen.getByLabelText(/mot de passe/i);
    expect(emailInput).toBeTruthy();
    expect(passInput).toBeTruthy();

    // Basculer vers inscription
    const btnSwitch = screen.getByText("Créer un compte");
    fireEvent.click(btnSwitch);
    expect(screen.getByRole("heading", { name: "Créer un compte" })).toBeTruthy();
  });
});
