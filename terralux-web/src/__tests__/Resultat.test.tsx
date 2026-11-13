import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Resultat from "../components/Resultat";
import type { ReponseRecommandations } from "../api/types";

describe("Composant Resultat - Tous les états (Étape 6 & 10)", () => {
  it("affiche l'indicateur d'analyse en cours pour l'état chargement", () => {
    render(<Resultat etat="chargement" />);
    expect(screen.getByRole("status")).toHaveTextContent(/analyse/i);
  });

  it("affiche le message d'erreur clair pour l'état erreur", () => {
    render(<Resultat etat="erreur" />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      /Impossible d'obtenir une recommandation/i
    );
  });

  it("affiche le message explicite si aucune recommandation n'est trouvée (liste vide)", () => {
    const donneesVides: ReponseRecommandations = {
      degrade: false,
      recommandations: [],
    };
    render(<Resultat etat="ok" donnees={donneesVides} />);
    expect(screen.getByText(/Aucune recommandation/i)).toBeInTheDocument();
  });

  it("affiche le bandeau de résultat partiel quand degrade est vrai", () => {
    const donneesPartielles: ReponseRecommandations = {
      degrade: true,
      recommandations: [
        {
          plante_id: "manioc-test",
          nom: "Manioc",
          pourquoi: "Résistance au déficit hydrique.",
          confiance: 0.45,
          sources_utilisees: ["Météo seule"],
          statut_validation: "valide",
        },
      ],
    };
    render(<Resultat etat="ok" donnees={donneesPartielles} />);
    expect(screen.getAllByText(/Résultat partiel/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/Manioc/i)).toBeInTheDocument();
  });

  it("signale explicitement qu'une fiche n'est pas encore validée par un expert", () => {
    const donneesNonValidees: ReponseRecommandations = {
      degrade: false,
      recommandations: [
        {
          plante_id: "plante-inconnue",
          nom: "Culture expérimentale",
          pourquoi: "Essai agroforestier.",
          confiance: 0.35,
          sources_utilisees: ["Historique seul"],
          statut_validation: "non_valide",
        },
      ],
    };
    render(<Resultat etat="ok" donnees={donneesNonValidees} />);
    expect(
      screen.getByText(/Fiche pas encore validée par un expert/i)
    ).toBeInTheDocument();
  });

  it("affiche le bandeau hors-ligne avec la date lorsque les données proviennent du cache", () => {
    const donneesNormales: ReponseRecommandations = {
      degrade: false,
      recommandations: [
        {
          plante_id: "riz-test",
          nom: "Riz pluvial",
          pourquoi: "Précipitations favorables.",
          confiance: 0.85,
          sources_utilisees: ["NASA POWER", "SoilGrids"],
          statut_validation: "valide",
        },
      ],
    };
    render(
      <Resultat
        etat="ok"
        donnees={donneesNormales}
        estHorsLigne={true}
        dateCache="2026-11-12T10:00:00.000Z"
      />
    );
    expect(screen.getByText(/Hors-ligne/i)).toBeInTheDocument();
  }, 15000);
});
