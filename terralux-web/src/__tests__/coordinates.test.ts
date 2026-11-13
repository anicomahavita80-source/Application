import { describe, it, expect } from "vitest";
import {
  versGeoJSONPoint,
  versGeoJSONPolygone,
  versLeaflet,
  coordonneesValides,
  type LatLng,
} from "../lib/coordinates";

const lux: LatLng = { lat: 49.6, lon: 6.1 };
const mada: LatLng = { lat: -18.8792, lon: 47.5079 };

describe("coordonnees (Étape 3 & 10)", () => {
  it("GeoJSON = lng puis lat, Leaflet = lat puis lng", () => {
    expect(versGeoJSONPoint(lux).coordinates).toEqual([6.1, 49.6]);
    expect(versLeaflet(lux)).toEqual([49.6, 6.1]);
  });

  it("convertit correctement un polygone GeoJSON fermé", () => {
    const sommets: LatLng[] = [
      { lat: 49.6, lon: 6.1 },
      { lat: 49.7, lon: 6.1 },
      { lat: 49.7, lon: 6.2 },
    ];
    const poly = versGeoJSONPolygone(sommets);
    expect(poly.type).toBe("Polygon");
    // Le premier et le dernier sommet de l'anneau extérieur doivent être identiques (polygone fermé)
    const anneau = poly.coordinates[0];
    expect(anneau[0]).toEqual([6.1, 49.6]);
    expect(anneau[anneau.length - 1]).toEqual([6.1, 49.6]);
    expect(anneau.length).toBe(4);
  });

  it("valide les coordonnées géographiques correctes", () => {
    expect(coordonneesValides(lux)).toBe(true);
    expect(coordonneesValides(mada)).toBe(true);
  });

  it("refuse les coordonnees invalides", () => {
    expect(coordonneesValides({ lat: 200, lon: 6 })).toBe(false);
    expect(coordonneesValides({ lat: -95, lon: 45 })).toBe(false);
    expect(coordonneesValides({ lat: 45, lon: 210 })).toBe(false);
    expect(coordonneesValides({ lat: NaN, lon: 6 })).toBe(false);
    expect(coordonneesValides({ lat: 45, lon: Infinity })).toBe(false);
  });
});
