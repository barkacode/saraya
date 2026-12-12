"use client";

import { useCallback, useState } from "react";
import type { Fete } from "@/data/fetes";
import FetesBulle from "./FetesBulle";
import FetesPopup from "./FetesPopup";

// Mémoire du module JavaScript : elle repart à zéro à chaque chargement complet de la page
// (arrivée sur le site, F5, Ctrl+Maj+R, nouvel onglet), donc la popup s'ouvre à chaque fois.
// En revanche elle survit aux navigations internes de Next.js (Accueil ⇄ La carte),
// pour ne pas rouvrir la popup quand on revient simplement sur l'accueil.
let fermeeDepuisLeChargement = false;

// Arrivée par un lien « /#noel » ou « /#reveillon » (navbar, lien partagé) : le visiteur va déjà
// vers le menu qu'il veut, on ne lui cache pas la section avec la popup.
function arriveSurUneSectionFete() {
  return ["#noel", "#reveillon"].includes(window.location.hash);
}

export default function FetesOverlay({ fetes }: { fetes: Fete[] }) {
  const [ouverte, setOuverte] = useState(() => !fermeeDepuisLeChargement && !arriveSurUneSectionFete());

  const fermer = useCallback(() => {
    fermeeDepuisLeChargement = true;
    setOuverte(false);
  }, []);

  return (
    <>
      <FetesBulle fetes={fetes} cachee={ouverte} onOuvrir={() => setOuverte(true)} />
      {ouverte && <FetesPopup fetes={fetes} onFermer={fermer} />}
    </>
  );
}
