export type LatLng = { lat: number; lon: number };

/** 
 * Leaflet utilise [lat, lng] ; GeoJSON utilise [lng, lat]. 
 * Ces fonctions évitent formellement toute inversion de coordonnées.
 */
export function versGeoJSONPoint(p: LatLng) {
  return { type: "Point" as const, coordinates: [p.lon, p.lat] }; // GeoJSON : lng puis lat
}

export function versGeoJSONPolygone(sommets: LatLng[]) {
  if (!sommets || sommets.length === 0) {
    return { type: "Polygon" as const, coordinates: [[]] };
  }
  const anneau = sommets.map((s) => [s.lon, s.lat]);
  anneau.push(anneau[0]); // un polygone GeoJSON est fermé
  return { type: "Polygon" as const, coordinates: [anneau] };
}

export function versLeaflet(p: LatLng): [number, number] {
  return [p.lat, p.lon]; // Leaflet : lat puis lng
}

export function coordonneesValides(p: LatLng): boolean {
  if (!p) return false;
  return (
    Number.isFinite(p.lat) &&
    Number.isFinite(p.lon) &&
    Math.abs(p.lat) <= 90 &&
    Math.abs(p.lon) <= 180
  );
}
