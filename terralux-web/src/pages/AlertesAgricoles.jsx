import { useLangue } from "../lib/LanguageContext";
import "../styles/AlertesAgricoles.css";

export default function AlertesAgricoles({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;

  const alertesList = [
    {
      id: "alert-1",
      level: "High",
      levelClass: "high",
      badgeColor: "#ef4444",
      title: "Risque Cyclonique Actif",
      desc: "Formation d'une dépression tropicale dans le canal de Mozambique. Risque de rafales violentes et précipitations torrentielles sur la Parcelle A d'ici 72h. Consolidez les buttes de manioc et assurez le curage des rigoles de drainage."
    },
    {
      id: "alert-2",
      level: "Medium",
      levelClass: "medium",
      badgeColor: "#f59e0b",
      title: "Période de déficit hydrique prévue",
      desc: "Chute de 35% de l'humidité volumétrique du sol prévue pour la seconde quinzaine. Appliquez un paillage organique épais au pied des cultures et limitez le sarclage pour préserver la réserve d'eau utile."
    },
    {
      id: "alert-3",
      level: "Info",
      levelClass: "info",
      badgeColor: "#2ee59d",
      title: "Ouverture de la fenêtre de semis optimal",
      desc: "Les conditions thermo-pluviométriques de la semaine prochaine favorisent l'enracinement immédiat du sorgho et des légumineuses à croissance rapide. Préparez vos semences certifiées."
    }
  ];

  return (
    <div className="alerts-container">
      <h1 className="alerts-title">{t("alertes.titre", currentLang)}</h1>

      <div className="alerts-cards-list">
        {alertesList.map((al) => (
          <div key={al.id} className={`alert-card ${al.levelClass}`}>
            <span className={`alert-badge ${al.levelClass}`}>
              {al.level}
            </span>
            <h2 className="alert-card-title">[{al.title}]</h2>
            <p className="alert-card-desc">{al.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
