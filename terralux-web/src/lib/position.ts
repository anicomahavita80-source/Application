import type { LatLng } from "./coordinates";

export type ResultatPosition =
  | { ok: true; position: LatLng; precisionM: number }
  | { ok: false; raison: "refuse" | "indisponible" | "delai" };

export function obtenirPosition(
  geo: Geolocation = typeof navigator !== "undefined" ? navigator.geolocation : (undefined as unknown as Geolocation)
): Promise<ResultatPosition> {
  return new Promise((resolve) => {
    if (!geo) return resolve({ ok: false, raison: "indisponible" });
    geo.getCurrentPosition(
      (p) =>
        resolve({
          ok: true,
          position: { lat: p.coords.latitude, lon: p.coords.longitude },
          precisionM: p.coords.accuracy,
        }),
      (err) =>
        resolve({
          ok: false,
          raison:
            err.code === 1 ? "refuse" : err.code === 3 ? "delai" : "indisponible",
        }),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  });
}
