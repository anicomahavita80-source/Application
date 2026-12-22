import { createContext, useContext, useState, useEffect } from "react";
import { t, LANGUES, getLangDirection, getLangueInfo } from "./i18n";

const LanguageContext = createContext(null);

export function LanguageProvider({ children, initialLanguage = "fr" }) {
  const [langue, setLangueState] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("terralux_langue");
      if (saved && LANGUES.some((l) => l.code === saved)) {
        return saved;
      }
    }
    return initialLanguage;
  });

  const changerLangue = (nouvelleLangue) => {
    setLangueState(nouvelleLangue);
    if (typeof window !== "undefined") {
      localStorage.setItem("terralux_langue", nouvelleLangue);
    }
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = langue;
      document.documentElement.dir = getLangDirection(langue);
    }
  }, [langue]);

  const value = {
    langue,
    setLangue: changerLangue,
    changerLangue,
    t: (cle) => t(cle, langue),
    langues: LANGUES,
    infoLangue: getLangueInfo(langue),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLangue() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      langue: "fr",
      setLangue: () => {},
      changerLangue: () => {},
      t: (cle, l = "fr") => t(cle, l),
      langues: LANGUES,
      infoLangue: getLangueInfo("fr"),
    };
  }
  return context;
}

export default LanguageContext;
