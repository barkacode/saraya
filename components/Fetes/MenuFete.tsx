import type { Etape } from "@/data/fetes";
import styles from "./fetes.module.css";

type Props = {
  etapes: Etape[];
  conclusion?: string;
  // h3 dans la popup (sous le h2 du titre), h4 dans les sections (sous le h3 de la carte).
  niveau?: "h3" | "h4";
};

export default function MenuFete({ etapes, conclusion, niveau = "h3" }: Props) {
  const Titre = niveau;
  return (
    <div>
      {etapes.map((etape) => (
        <div key={etape.titre} className={styles.etape}>
          <Titre className={styles.etapeTitre}>{etape.titre}</Titre>
          <ul className={styles.plats}>
            {etape.plats.map((plat) => (
              <li key={plat.nom} className={styles.plat}>
                {plat.nom}
                {plat.detail && <span className={styles.platDetail}>{plat.detail}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {conclusion && <p className={styles.conclusion}>{conclusion}</p>}
    </div>
  );
}
