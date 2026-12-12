"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import type { Fete } from "@/data/fetes";
import { useFetes } from "@/hooks/useFetes";

// Le code de la popup, des sections, de la neige et des feux d'artifice n'est téléchargé
// que si une fête est en cours. Le reste de l'année, ces composants ne coûtent rien au site.
const FetesOverlay = dynamic(() => import("./FetesOverlay"), { ssr: false });
const NoelSection = dynamic(() => import("./NoelSection"), { ssr: false });
const ReveillonSection = dynamic(() => import("./ReveillonSection"), { ssr: false });

/** Popup à l'ouverture + bulle « sapin » en bas à droite. */
export function FetesPopupEtBulle() {
  const { noel, reveillon } = useFetes();
  const fetes = useMemo<Fete[]>(
    () => [...(noel ? (["noel"] as const) : []), ...(reveillon ? (["reveillon"] as const) : [])],
    [noel, reveillon],
  );
  if (fetes.length === 0) return null;
  return <FetesOverlay fetes={fetes} />;
}

/** Sections #noel et #reveillon, dans le flux de la page d'accueil. */
export function FetesSections() {
  const { noel, reveillon } = useFetes();
  return (
    <>
      {noel && <NoelSection />}
      {reveillon && <ReveillonSection />}
    </>
  );
}
