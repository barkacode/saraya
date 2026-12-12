"use client";

import { useSyncExternalStore } from "react";
import { FIN_NOEL, FIN_REVEILLON } from "@/data/fetesDates";

export type FetesActives = { noel: boolean; reveillon: boolean };

// La page d'accueil est générée au build : une date évaluée côté serveur serait celle
// du build, pas celle du visiteur. On lit donc l'heure uniquement dans le navigateur.

const AUCUNE: FetesActives = { noel: false, reveillon: false };
let cache: FetesActives = AUCUNE;

function lire(): FetesActives {
  const maintenant = Date.now();
  const noel = maintenant < FIN_NOEL.getTime();
  const reveillon = maintenant < FIN_REVEILLON.getTime();
  // useSyncExternalStore exige le même objet tant que rien n'a changé.
  if (cache.noel !== noel || cache.reveillon !== reveillon) cache = { noel, reveillon };
  return cache;
}

// Réveille les composants à la prochaine échéance, si la page reste ouverte à ce moment-là.
function abonner(prevenir: () => void) {
  let minuteur: ReturnType<typeof setTimeout> | undefined;
  const planifier = () => {
    const delais = [FIN_NOEL, FIN_REVEILLON]
      .map((fin) => fin.getTime() - Date.now())
      .filter((ms) => ms > 0);
    if (delais.length === 0) return;
    // setTimeout plafonne à ~24,8 jours : au-delà, on se contente de replanifier.
    minuteur = setTimeout(() => {
      prevenir();
      planifier();
    }, Math.min(Math.min(...delais) + 1000, 2 ** 31 - 1));
  };
  planifier();
  return () => clearTimeout(minuteur);
}

export function useFetes(): FetesActives {
  return useSyncExternalStore(abonner, lire, () => AUCUNE);
}

export function auMoinsUneFete({ noel, reveillon }: FetesActives) {
  return noel || reveillon;
}
