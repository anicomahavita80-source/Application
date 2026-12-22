import { nouvelleTaille } from "../lib";

/** 
 * Réduit et recompresse la photo dans le navigateur. 
 * Le passage par un canvas supprime automatiquement les métadonnées EXIF et la position GPS privée.
 */
export async function compresserImage(
  fichier: File, 
  maxCote = 1600, 
  qualite = 0.8
): Promise<Blob> {
  // Support navigateurs modernes avec createImageBitmap
  if (typeof createImageBitmap === "function") {
    const image = await createImageBitmap(fichier, { imageOrientation: "from-image" });
    const { largeur, hauteur } = nouvelleTaille(image.width, image.height, maxCote);
    const canvas = document.createElement("canvas");
    canvas.width = largeur;
    canvas.height = hauteur;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("contexte canvas indisponible");
    ctx.drawImage(image, 0, 0, largeur, hauteur);
    image.close();
    return new Promise((resolve, reject) =>
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("compression impossible"))),
        "image/jpeg",
        qualite
      )
    );
  }

  // Repli Image standard pour compatibilité maximale
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(fichier);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const { largeur, hauteur } = nouvelleTaille(img.width, img.height, maxCote);
      const canvas = document.createElement("canvas");
      canvas.width = largeur;
      canvas.height = hauteur;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("contexte canvas indisponible"));
      ctx.drawImage(img, 0, 0, largeur, hauteur);
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("compression impossible"))),
        "image/jpeg",
        qualite
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("photo illisible"));
    };
    img.src = url;
  });
}

/** 
 * fetch ne donne pas la progression de l'envoi : on utilise XMLHttpRequest avec barre de progression.
 */
export function envoyerPhoto(
  url: string,
  photo: Blob,
  lat: number,
  lon: number,
  onProgres: (pct: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.timeout = 60000;
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && e.total > 0) {
        onProgres(Math.round((100 * e.loaded) / e.total));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve();
      } else {
        reject(new Error("HTTP " + xhr.status));
      }
    };
    xhr.onerror = () => reject(new Error("reseau indisponible"));
    xhr.ontimeout = () => reject(new Error("delai depasse"));

    const form = new FormData();
    form.append("photo", photo, "parcelle.jpg");
    form.append("lat", String(lat));
    form.append("lon", String(lon));
    xhr.send(form);
  });
}
