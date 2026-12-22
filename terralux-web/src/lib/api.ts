export class ErreurApi extends Error {
  constructor(public statut: number, message: string) {
    super(message);
    this.name = "ErreurApi";
  }
}

export async function appelApi<T>(
  url: string, 
  options: RequestInit = {}, 
  delaiMs = 15000
): Promise<T> {
  const controleur = new AbortController();
  const minuteur = setTimeout(() => controleur.abort(), delaiMs);
  try {
    const rep = await fetch(url, { ...options, signal: controleur.signal });
    if (!rep.ok) {
      throw new ErreurApi(rep.status, "Erreur " + rep.status);
    }
    return (await rep.json()) as T;
  } catch (e) {
    if (e instanceof ErreurApi) throw e;
    if (e instanceof DOMException && e.name === "AbortError") {
      throw new ErreurApi(0, "delai depasse");
    }
    throw new ErreurApi(0, "reseau indisponible");
  } finally {
    clearTimeout(minuteur);
  }
}
