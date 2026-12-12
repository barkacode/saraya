"use client";

import { NOMS_FETES, type Fete } from "@/data/fetes";
import { cn } from "@/lib/utils";
import Sapin from "./Sapin";
import styles from "./fetes.module.css";

type Props = { fetes: Fete[]; cachee: boolean; onOuvrir: () => void };

export default function FetesBulle({ fetes, cachee, onOuvrir }: Props) {
  const noms = fetes.map((f) => NOMS_FETES[f]).join(" & ");
  return (
    // Reste monté pendant que la popup est ouverte : à la fermeture, le focus revient sur ce bouton.
    <div className={cn(styles.fetes, styles.bulle)} hidden={cachee}>
      <button type="button" className={styles.bulleBouton} onClick={onOuvrir} aria-label={`Voir les menus ${noms}`}>
        <Sapin className={styles.bulleSapin} />
      </button>
      <span className={styles.bulleInfo} aria-hidden="true">Menus {noms}</span>
    </div>
  );
}
