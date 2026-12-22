import { useState, useEffect } from "react";
import { stockageNavigateur } from "../lib/cache";

export interface ElementEnAttente {
  id: string;
  type: "photo" | "analyse";
  date: string;
  lat: number;
  lon: number;
  blobUrl?: string;
  tentatives: number;
}

const STORAGE_KEY = "terralux_offline_queue";

export function useOfflineQueue() {
  const [estEnLigne, setEstEnLigne] = useState<boolean>(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );
  const [elementsEnAttente, setElementsEnAttente] = useState<ElementEnAttente[]>([]);

  // Écouter les changements de connexion réseau
  useEffect(() => {
    const onlineHandler = () => setEstEnLigne(true);
    const offlineHandler = () => setEstEnLigne(false);

    window.addEventListener("online", onlineHandler);
    window.addEventListener("offline", offlineHandler);

    // Charger les éléments en attente
    stockageNavigateur.get(STORAGE_KEY).then((data) => {
      if (data) {
        try {
          setElementsEnAttente(JSON.parse(data));
        } catch {
          // ignore
        }
      }
    });

    return () => {
      window.removeEventListener("online", onlineHandler);
      window.removeEventListener("offline", offlineHandler);
    };
  }, []);

  const ajouterAFile = async (element: Omit<ElementEnAttente, "id" | "date" | "tentatives">) => {
    const nouvelElement: ElementEnAttente = {
      ...element,
      id: "queue-" + Date.now(),
      date: new Date().toISOString(),
      tentatives: 0,
    };
    const miseAJour = [...elementsEnAttente, nouvelElement];
    setElementsEnAttente(miseAJour);
    await stockageNavigateur.set(STORAGE_KEY, JSON.stringify(miseAJour));
  };

  const viderFile = async () => {
    setElementsEnAttente([]);
    await stockageNavigateur.set(STORAGE_KEY, JSON.stringify([]));
  };

  return {
    estEnLigne,
    elementsEnAttente,
    ajouterAFile,
    viderFile,
  };
}
