import { render, screen, fireEvent } from "@testing-library/react";
import Resultat from "../components/Resultat";

describe("Composant Resultat - Validation de tous les états (Étape 6)", () => {
  it("Affiche l'état de chargement honnête", () => {
    render(<Resultat etat="chargement" />);
    const status = screen.getByRole("status");
    expect(status.textContent).toMatch(/analyse en cours/i);
  });

  it("Affiche l'état d'erreur avec possibilité de réessai", () => {
    const handleRetry = vi.fn();
    render(<Resultat etat="erreur" onRetry={handleRetry} />);
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toMatch(/impossible d'obtenir une recommandation/i);

    const bouton = screen.getByRole("button", { name: /réessayer/i });
    fireEvent.click(bouton);
    expect(handleRetry).toHaveBeenCalledTimes(1);
  });

  it("Affiche le signalement de résultat partiel (dégradé)", () => {
    const donneesDegradees = {
      degrade: true,
      recommandations: [
        {
          plante_id: "manioc_mg",
          nom_commun: "Manioc doux",
          pourquoi: "Estimation basée sur historique partiel.",
          confiance: 0.35,
          sources_utilisees: ["historique"],
          statut_validation: "valide",
        },
      ],
    };
    render(<Resultat etat="ok" donnees={donneesDegradees} />);
    expect(screen.getByText(/résultat partiel/i)).toBeTruthy();
    expect(screen.getByText(/confiance faible/i)).toBeTruthy();
  });

  it("Affiche le message adéquat lorsque la liste de recommandations est vide", () => {
    const donneesVides = {
      degrade: false,
      recommandations: [],
    };
    render(<Resultat etat="ok" donnees={donneesVides} />);
    expect(screen.getByText(/aucune recommandation pour ce lieu/i)).toBeTruthy();
  });

  it("Affiche la mention d'attente d'expert si la fiche n'est pas encore validée", () => {
    const donneesNonValidees = {
      degrade: false,
      recommandations: [
        {
          plante_id: "sorgho_grain",
          nom_commun: "Sorgho grain",
          pourquoi: "Culture adaptée aux sols drainants.",
          confiance: 0.65,
          sources_utilisees: ["satellite", "historique"],
          statut_validation: "non_valide",
        },
      ],
    };
    render(<Resultat etat="ok" donnees={donneesNonValidees} />);
    expect(screen.getByText(/fiche pas encore validée par un expert/i)).toBeTruthy();
    expect(screen.getByText(/confiance moyenne/i)).toBeTruthy();
  });
});
