import { envoyerPhoto } from "./envoi";

export interface EnvoiEnAttente {
  id: string;
  dateCreation: string;
  lat: number;
  lon: number;
  photoBlobBase64?: string;
  tentatives: number;
  dernierMessage?: string;
}

const OUTBOX_KEY = "terralux_offline_outbox";

export class OutboxManager {
  static getFileAttente(): EnvoiEnAttente[] {
    try {
      const data = localStorage.getItem(OUTBOX_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static async ajouterEnvoi(lat: number, lon: number, photo?: Blob): Promise<EnvoiEnAttente> {
    const outbox = this.getFileAttente();
    let photoBase64: string | undefined = undefined;

    if (photo) {
      photoBase64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(photo);
      });
    }

    const item: EnvoiEnAttente = {
      id: "outbox_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
      dateCreation: new Date().toISOString(),
      lat,
      lon,
      photoBlobBase64: photoBase64,
      tentatives: 0
    };

    outbox.push(item);
    localStorage.setItem(OUTBOX_KEY, JSON.stringify(outbox));
    return item;
  }

  static supprimerEnvoi(id: string): void {
    const outbox = this.getFileAttente().filter((item) => item.id !== id);
    localStorage.setItem(OUTBOX_KEY, JSON.stringify(outbox));
  }

  static viderFile(): void {
    localStorage.removeItem(OUTBOX_KEY);
  }

  static async synchroniser(
    url: string,
    onProgresItem?: (id: string, pct: number) => void
  ): Promise<{ reussis: number; echecs: number }> {
    const outbox = this.getFileAttente();
    let reussis = 0;
    let echecs = 0;

    for (const item of outbox) {
      try {
        item.tentatives += 1;
        let blob: Blob;
        if (item.photoBlobBase64) {
          const res = await fetch(item.photoBlobBase64);
          blob = await res.blob();
        } else {
          blob = new Blob([], { type: "image/jpeg" });
        }

        await envoyerPhoto(url, blob, item.lat, item.lon, (pct) => {
          onProgresItem?.(item.id, pct);
        });

        this.supprimerEnvoi(item.id);
        reussis += 1;
      } catch (e) {
        echecs += 1;
        item.dernierMessage = e instanceof Error ? e.message : "Erreur inconnue";
      }
    }

    return { reussis, echecs };
  }
}
