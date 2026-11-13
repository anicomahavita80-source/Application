/**
 * fetch ne donne pas la progression de l'envoi : on utilise XMLHttpRequest.
 * Timeout 60 000 ms, progression gérée de 0 à 100%.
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
