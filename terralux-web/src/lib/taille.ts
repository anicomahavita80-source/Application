/** 
 * Dimensions après réduction : le plus grand côté ne dépasse pas maxCote, proportions gardées.
 */
export function nouvelleTaille(largeur: number, hauteur: number, maxCote: number) {
  const plusGrandCote = Math.max(largeur, hauteur);
  if (plusGrandCote <= 0) return { largeur: 0, hauteur: 0 };
  const echelle = Math.min(1, maxCote / plusGrandCote);
  return { 
    largeur: Math.round(largeur * echelle), 
    hauteur: Math.round(hauteur * echelle) 
  };
}
