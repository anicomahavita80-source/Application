export type Stockage = {
  get(cle: string): Promise<string | null>;
  set(cle: string, valeur: string): Promise<void>;
};

/** 
 * Essaie le réseau ; en cas d'échec, renvoie la dernière réponse enregistrée (horsLigne = true).
 */
export async function avecCache<T>(
  cle: string, 
  charger: () => Promise<T>, 
  stock: Stockage
) {
  try {
    const donnees = await charger();
    await stock.set(cle, JSON.stringify({ donnees, date: new Date().toISOString() }));
    return { donnees, horsLigne: false, date: null as string | null };
  } catch (e) {
    const brut = await stock.get(cle);
    if (brut === null) throw e; // rien en cache : on remonte l'erreur
    const { donnees, date } = JSON.parse(brut);
    return { donnees: donnees as T, horsLigne: true, date: date as string | null };
  }
}

/**
 * Implémentation de Stockage utilisant localStorage du navigateur (ou IndexedDB fallback)
 */
export const stockageNavigateur: Stockage = {
  async get(cle: string): Promise<string | null> {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        return window.localStorage.getItem(cle);
      }
    } catch {
      // Ignorer si stockage non accessible
    }
    return null;
  },
  async set(cle: string, valeur: string): Promise<void> {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(cle, valeur);
      }
    } catch {
      // Ignorer si quota dépassé
    }
  }
};
