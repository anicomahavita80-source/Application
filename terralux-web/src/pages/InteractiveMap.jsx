import { useState } from "react";
import CarteParcelle from "../components/CarteParcelle";
import { LIEUX_DEMO } from "../api/mockData";
import { useLangue } from "../lib/LanguageContext";

export default function InteractiveMap({ langue: propLangue }) {
  const { t, langue: ctxLangue } = useLangue();
  const currentLang = propLangue || ctxLangue;
  const [point, setPoint] = useState({ lat: LIEUX_DEMO.madagascar.lat, lon: LIEUX_DEMO.madagascar.lon });

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", color: "#ffffff" }}>
      <h1 style={{ margin: "0 0 0.5rem 0", color: "#ffffff", fontSize: "1.75rem", fontWeight: 700 }}>
        🗺️ {t("carte.titre", currentLang)}
      </h1>
      <p style={{ margin: "0 0 1.5rem 0", color: "#94a3b8", fontSize: "0.9rem" }}>
        {t("carte.aide", currentLang)}
      </p>

      <div style={{ background: "#111C28", padding: "1.25rem", borderRadius: "16px", border: "1px solid rgba(255, 255, 255, 0.08)" }}>
        <CarteParcelle
          point={point}
          onChoix={setPoint}
          langue={currentLang}
        />
      </div>
    </div>
  );
}
