import { useState, useCallback } from "react";
import { t as translate, type Langue } from "../lib/i18n";

export function useI18n() {
  const [langue, setLangueState] = useState<Langue>(() => {
    try {
      const saved = localStorage.getItem("terralux_langue") as Langue;
      if (saved && (saved === "fr" || saved === "en" || saved === "mg")) {
        return saved;
      }
    } catch {
      // Ignorer
    }
    return "fr";
  });

  const setLangue = useCallback((nl: Langue) => {
    setLangueState(nl);
    try {
      localStorage.setItem("terralux_langue", nl);
    } catch {
      // Ignorer
    }
  }, []);

  const t = useCallback(
    (cle: string, vars?: Record<string, string | number>) => {
      return translate(cle, langue, vars);
    },
    [langue]
  );

  return { langue, setLangue, t };
}
