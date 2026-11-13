/** Dimensions apres reduction : le plus grand cote ne depasse pas maxCote, proportions gardees. */
export function nouvelleTaille(
  largeur: number,
  hauteur: number,
  maxCote: number
): { largeur: number; hauteur: number } {
  const maxDim = Math.max(largeur, hauteur);
  if (maxDim <= 0) return { largeur: 0, hauteur: 0 };
  const echelle = Math.min(1, maxCote / maxDim);
  return {
    largeur: Math.round(largeur * echelle),
    hauteur: Math.round(hauteur * echelle),
  };
}

/**
 * Reduit et recompresse la photo dans le navigateur.
 * Un canvas ne conserve pas l'EXIF ni les métadonnées GPS (protection vie privée).
 */
export async function compresserImage(
  fichier: File,
  maxCote = 1600,
  qualite = 0.8
): Promise<Blob> {
  if (typeof window === "undefined" || !window.createImageBitmap) {
    // Cas environnement non-navigateur / fallback
    return fichier;
  }

  const image = await createImageBitmap(fichier, {
    imageOrientation: "from-image",
  });
  const { largeur, hauteur } = nouvelleTaille(image.width, image.height, maxCote);
  const canvas = document.createElement("canvas");
  canvas.width = largeur;
  canvas.height = hauteur;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("compression impossible: contexte 2D indisponible");
  }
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
