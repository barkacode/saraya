"use client";

import { REVEILLON, TELEPHONE } from "@/data/fetes";
import { cn } from "@/lib/utils";
import BoutonReserver from "./BoutonReserver";
import FeuxArtifice from "./FeuxArtifice";
import MenuFete from "./MenuFete";
import Neige from "./Neige";
import styles from "./fetes.module.css";
import { useAncre } from "./useAncre";

const FORMULES = [
  { cle: "adulte", titre: "Menu adulte", sousTitre: undefined, ...REVEILLON.adulte },
  { cle: "enfant", titre: "Menu enfant", sousTitre: REVEILLON.enfant.age, ...REVEILLON.enfant },
];

export default function ReveillonSection() {
  const ref = useAncre<HTMLElement>("reveillon");

  return (
    <section id="reveillon" ref={ref} aria-labelledby="reveillon-titre" className={cn(styles.fetes, styles.reveillon, styles.section)}>
      <div className={styles.neigeSection}>
        <Neige densite={0.5} />
      </div>

      <div className={styles.sectionInterieur}>
        <header className={styles.entete}>
          <FeuxArtifice className={styles.feuSectionG} />
          <FeuxArtifice className={styles.feuSectionD} delai={1.3} />
          <h2 id="reveillon-titre" className={styles.titreBloc}>
            <span className={styles.surtitre}>{REVEILLON.surtitre}</span>
            <span className={styles.titre}>{REVEILLON.titre}</span>
          </h2>
          <p className={styles.date}>{REVEILLON.date}</p>
          <p className={styles.ambiance}>
            {REVEILLON.ambiance.map((a) => <span key={a}>{a}</span>)}
          </p>
          <p className={styles.accroche}>{REVEILLON.accroche}.</p>
        </header>

        <div className={cn(styles.cartes, styles.cartesDeux)}>
          {FORMULES.map((f) => (
            <article key={f.cle} className={styles.carte}>
              <div className={styles.carteEntete}>
                <h3 className={styles.carteTitre}>
                  {f.titre}
                  {f.sousTitre && <small>{f.sousTitre}</small>}
                </h3>
                <div className={styles.prix}>
                  {f.prix} €{f.cle === "adulte" && <small> / pers.</small>}
                </div>
              </div>
              <MenuFete etapes={f.menu} conclusion={f.conclusion} niveau="h4" />
            </article>
          ))}
        </div>

        <div className={cn(styles.infos, styles.infosDeux)}>
          <div className={styles.info}>
            <p className={styles.encartTitre}>Deux services · {REVEILLON.reservation}</p>
            <div className={styles.services}>
              {REVEILLON.services.map((s) => (
                <div key={s.nom} className={styles.service}>
                  <span>{s.nom}</span>
                  <strong>{s.horaire}</strong>
                </div>
              ))}
            </div>
            <a className={styles.tel} href={TELEPHONE.lien}>{TELEPHONE.affiche}</a>
          </div>
          <div className={styles.info}>
            <p className={styles.encartTitre}>{REVEILLON.parkings.length} parkings à proximité</p>
            <ul>
              {REVEILLON.parkings.map((p) => (
                <li key={p.nom}>
                  <strong>{p.nom}</strong>, {p.adresse}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.appel}>
          <BoutonReserver libelle="Réserver ma table" />
        </div>
      </div>
    </section>
  );
}
