// Dates de fin des fêtes (heure locale du visiteur), à changer chaque année.
// Fichier séparé de data/fetes.ts exprès : la page d'accueil et la navbar n'importent que ces
// deux dates pour savoir quoi afficher. Le texte des menus n'est donc téléchargé que pendant les fêtes.

/** Tout ce qui concerne Noël disparaît le 25 décembre à 0h. */
export const FIN_NOEL = new Date(2026, 11, 25, 0, 0);

/** Le Réveillon reste affiché jusqu'au 1er janvier à 1h, pour la fin de la soirée. */
export const FIN_REVEILLON = new Date(2027, 0, 1, 1, 0);
