export type Stockage = {
  get(cle: string): Promise<string | null>;
  set(cle: string, valeur: string): Promise<void>;
  remove?(cle: string): Promise<void>;
};

/**
 * Mémoire locale / IndexedDB fallback pour le stockage hors-ligne
 */
export class StockageLocal implements Stockage {
  private prefix = "terralux_cache_";

  async get(cle: string): Promise<string | null> {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        return window.localStorage.getItem(this.prefix + cle);
      }
    } catch {
      // Fallback si localStorage indisponible
    }
    return null;
  }

  async set(cle: string, valeur: string): Promise<void> {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(this.prefix + cle, valeur);
      }
    } catch {
      // Quota dépassé ou désactivé
    }
  }

  async remove(cle: string): Promise<void> {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.removeItem(this.prefix + cle);
      }
    } catch {
      // Erreur ignorée
    }
  }

  async viderTout(): Promise<void> {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        const keys = Object.keys(window.localStorage).filter((k) => k.startsWith(this.prefix));
        keys.forEach((k) => window.localStorage.removeItem(k));
      }
    } catch {
      // Erreur ignorée
    }
  }
}

export const stockageParDefaut = new StockageLocal();

/**
 * Essaie le reseau ; en cas d'echec, renvoie la derniere reponse enregistree (horsLigne = true).
 */
export async function avecCache<T>(
  cle: string,
  charger: () => Promise<T>,
  stock: Stockage = stockageParDefaut
): Promise<{ donnees: T; horsLigne: boolean; date: string | null }> {
  try {
    const donnees = await charger();
    await stock.set(
      cle,
      JSON.stringify({ donnees, date: new Date().toISOString() })
    );
    return { donnees, horsLigne: false, date: null };
  } catch (e) {
    const brut = await stock.get(cle);
    if (brut === null) throw e; // rien en cache : on remonte l'erreur
    const { donnees, date } = JSON.parse(brut);
    return { donnees: donnees as T, horsLigne: true, date: date as string | null };
  }
}
