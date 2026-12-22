import { useState } from "react";
import CarteParcelle from "../components/CarteParcelle";
import ChampPhoto from "../components/ChampPhoto";
import ConsentementModal from "../components/ConsentementModal";
import Resultat from "../components/Resultat";
import FrisePrevisions from "../components/FrisePrevisions";
import BandeauHorsLigne from "../components/BandeauHorsLigne";
import { obtenirPosition, avecCache, stockageNavigateur } from "../lib";
import { useLangue } from "../lib/LanguageContext";
import { useRecommandations } from "../hooks/useRecommandations";
import { LIEUX_DEMO, MOCK_PREVISIONS_CLIMAT } from "../api/mockData";

export default function ParcoursAgricole({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  // État du parcours
  const [pointChoisi, setPointChoisi] = useState({ lat: -19.865, lon: 47.033 }); // Par défaut Vakinankaratra Madagascar
  const [photoBlob, setPhotoBlob] = useState(null);
  const [modalConsentementOuverte, setModalConsentementOuverte] = useState(false);
  const [consentements, setConsentements] = useState({
    consentPosition: false,
    consentPhoto: false,
  });

  const [messagePosition, setMessagePosition] = useState("");
  const [progresPhoto, setProgresPhoto] = useState(null);
  const [modeSimulation, setModeSimulation] = useState("normal");
  const [dateCacheHorsLigne, setDateCacheHorsLigne] = useState(null);

  // Hook TanStack Query pour les recommandations
  const mutationRecommandations = useRecommandations();

  // Géolocalisation via l'API navigateur
  const handleDemandePosition = async () => {
    if (!consentements.consentPosition) {
      setModalConsentementOuverte(true);
      return;
    }

    setMessagePosition(t("position.chargement", currentLang));
    const resultat = await obtenirPosition();

    if (resultat.ok) {
      setPointChoisi(resultat.position);
      if (resultat.precisionM > 1000) {
        setMessagePosition(`📍 Position obtenue. ${t("position.precision_faible", currentLang)} (±${Math.round(resultat.precisionM)} m)`);
      } else {
        setMessagePosition(`✓ Position GPS acquise avec précision (±${Math.round(resultat.precisionM)} m).`);
      }
    } else {
      if (resultat.raison === "refuse") {
        setMessagePosition(`⚠️ ${t("position.refuse", currentLang)}`);
      } else if (resultat.raison === "delai") {
        setMessagePosition(`⚠️ ${t("position.delai", currentLang)}`);
      } else {
        setMessagePosition(`⚠️ ${t("position.indisponible", currentLang)}`);
      }
    }
  };

  const handleValidationConsentement = (choix) => {
    setConsentements(choix);
    setModalConsentementOuverte(false);
    if (choix.consentPosition) {
      handleDemandePosition();
    }
  };

  const lancerAnalyse = async () => {
    if (!pointChoisi) return;

    try {
      const res = await avecCache(
        `reco_${pointChoisi.lat.toFixed(2)}_${pointChoisi.lon.toFixed(2)}`,
        () => mutationRecommandations.mutateAsync({ point: pointChoisi, modeSimulation }),
        stockageNavigateur
      );

      if (res.horsLigne) {
        setDateCacheHorsLigne(res.date);
      } else {
        setDateCacheHorsLigne(null);
      }
    } catch (err) {
      console.error("Échec de l'obtention des recommandations :", err);
    }
  };

  const cardStyle = {
    background: "#111C28",
    padding: "1.5rem",
    borderRadius: "14px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    marginBottom: "1.5rem",
    color: "#ffffff",
  };

  return (
    <div className="parcours-agricole" style={{ maxWidth: "1000px", margin: "0 auto", color: "#ffffff" }}>
      {dateCacheHorsLigne && (
        <BandeauHorsLigne 
          dateDerniereSynchro={dateCacheHorsLigne} 
          langue={currentLang} 
          onReessayer={lancerAnalyse} 
        />
      )}

      {/* Barre de démonstration rapide */}
      <div style={{ background: "#0B131C", padding: "0.85rem 1.25rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.08)", marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
        <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>
          <strong>Parcelles étalons :</strong>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => setPointChoisi({ lat: LIEUX_DEMO.madagascar.lat, lon: LIEUX_DEMO.madagascar.lon })}
            style={{
              padding: "0.4rem 0.85rem",
              background: pointChoisi.lat === LIEUX_DEMO.madagascar.lat ? "rgba(46, 229, 157, 0.15)" : "#111C28",
              color: pointChoisi.lat === LIEUX_DEMO.madagascar.lat ? "#2ee59d" : "#cbd5e1",
              border: pointChoisi.lat === LIEUX_DEMO.madagascar.lat ? "1.5px solid #2ee59d" : "1px solid rgba(255,255,255,0.1)",
              borderRadius: "20px",
              fontSize: "0.825rem",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            🇲🇬 Madagascar (Vakinankaratra)
          </button>

          <button
            type="button"
            onClick={() => setPointChoisi({ lat: LIEUX_DEMO.europe.lat, lon: LIEUX_DEMO.europe.lon })}
            style={{
              padding: "0.4rem 0.85rem",
              background: pointChoisi.lat === LIEUX_DEMO.europe.lat ? "rgba(46, 229, 157, 0.15)" : "#111C28",
              color: pointChoisi.lat === LIEUX_DEMO.europe.lat ? "#2ee59d" : "#cbd5e1",
              border: pointChoisi.lat === LIEUX_DEMO.europe.lat ? "1.5px solid #2ee59d" : "1px solid rgba(255,255,255,0.1)",
              borderRadius: "20px",
              fontSize: "0.825rem",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            🇪🇺 Europe (Luxembourg)
          </button>
        </div>

        {/* Simulateur backend */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
          <label htmlFor="simul-mode" style={{ fontSize: "0.75rem", color: "#64748b" }}>Mode test :</label>
          <select
            id="simul-mode"
            value={modeSimulation}
            onChange={(e) => setModeSimulation(e.target.value)}
            style={{ fontSize: "0.75rem", padding: "0.3rem 0.5rem", borderRadius: "6px", background: "#111C28", color: "#ffffff", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <option value="normal">Standard (complet)</option>
            <option value="degrade">Dégradé (partiel)</option>
            <option value="vide">Liste vide</option>
            <option value="erreur">Erreur serveur</option>
          </select>
        </div>
      </div>

      {/* ÉTAPE 1 : CHOIX DU LIEU & CARTE */}
      <section style={cardStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
          <h2 style={{ margin: 0, fontSize: "1.25rem", color: "#ffffff", fontWeight: 700 }}>
            1. {t("position.titre", currentLang)}
          </h2>

          <button
            type="button"
            onClick={handleDemandePosition}
            style={{
              background: "#2ee59d",
              color: "#051a11",
              border: "none",
              padding: "0.55rem 1.15rem",
              borderRadius: "20px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "0.85rem",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            📡 {t("position.bouton", currentLang)}
          </button>
        </div>

        {messagePosition && (
          <p role="status" style={{ margin: "0 0 1rem 0", fontSize: "0.85rem", color: "#38bdf8" }}>
            {messagePosition}
          </p>
        )}

        <CarteParcelle
          point={pointChoisi}
          onChoix={setPointChoisi}
          langue={currentLang}
          centreInitial={[pointChoisi.lat, pointChoisi.lon]}
        />
      </section>

      {/* ÉTAPE 2 : PRISE DE PHOTO TERRAIN */}
      <section style={cardStyle}>
        <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.25rem", color: "#ffffff", fontWeight: 700 }}>
          2. {t("photo.titre", currentLang)}
        </h2>

        <ChampPhoto
          onPhoto={(blob) => {
            setPhotoBlob(blob);
            setProgresPhoto(100);
          }}
          onRecommencer={() => {
            setPhotoBlob(null);
            setProgresPhoto(null);
          }}
          langue={currentLang}
          progresEnvoi={progresPhoto}
        />
      </section>

      {/* ACTION : DÉCLENCHEMENT DE L'ANALYSE */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <button
          type="button"
          onClick={lancerAnalyse}
          disabled={mutationRecommandations.isPending}
          style={{
            background: "#2ee59d",
            color: "#051a11",
            border: "none",
            padding: "0.95rem 2.25rem",
            borderRadius: "24px",
            fontSize: "1.05rem",
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(46, 229, 157, 0.4)",
          }}
        >
          {mutationRecommandations.isPending ? "⏳ Analyse en cours..." : "🚀 Obtenir les recommandations agronomiques"}
        </button>
      </div>

      {/* ÉTAPE 3 : RÉSULTATS */}
      <section style={cardStyle}>
        <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.25rem", color: "#ffffff", fontWeight: 700 }}>
          3. Recommandations et confiance agronomique
        </h2>

        <Resultat
          etat={
            mutationRecommandations.isPending
              ? "chargement"
              : mutationRecommandations.isError
              ? "erreur"
              : mutationRecommandations.data
              ? "ok"
              : "chargement"
          }
          donnees={mutationRecommandations.data}
          onRetry={lancerAnalyse}
          langue={currentLang}
        />
      </section>

      {/* FRISE PASSÉ ET FUTUR */}
      <FrisePrevisions previsions={MOCK_PREVISIONS_CLIMAT} langue={currentLang} />

      {/* MODALE DE CONSENTEMENT (RGPD) */}
      <ConsentementModal
        isOpen={modalConsentementOuverte}
        onValider={handleValidationConsentement}
        onRefuser={() => setModalConsentementOuverte(false)}
        langue={currentLang}
      />
    </div>
  );
}
