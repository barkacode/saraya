"use client";

import { useEffect, useRef } from "react";

// Les sections des fêtes n'existent qu'après le chargement de la page (elles dépendent de la date
// du visiteur). En arrivant par un lien « /#noel », le navigateur a déjà cherché l'ancre sans la
// trouver : on fait le défilement nous-mêmes une fois la section affichée.
export function useAncre<T extends HTMLElement>(id: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (window.location.hash === `#${id}`) ref.current?.scrollIntoView();
  }, [id]);
  return ref;
}
