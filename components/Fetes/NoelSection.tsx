"use client";

import { NOEL, TELEPHONE } from "@/data/fetes";
import { cn } from "@/lib/utils";
import BoutonReserver from "./BoutonReserver";
import MenuFete from "./MenuFete";
import Neige from "./Neige";
import Sapin from "./Sapin";
import styles from "./fetes.module.css";
import { useAncre } from "./useAncre";

export default function NoelSection() {
  const ref = useAncre<HTMLElement>("noel");

  return (
    <section id="noel" ref={ref} aria-labelledby="noel-titre" className={cn(styles.fetes, styles.noel, styles.section)}>
      <div className={styles.neigeSection}>
        <Neige densite={0.5} />
      </div>
      <Sapin className={styles.sapinCoinG} />
      <Sapin className={styles.sapinCoinD} />

      <div className={styles.sectionInterieur}>
        <header className={styles.entete}>
          <Sapin className={styles.sapinSection} />
          <h2 id="noel-titre" className={styles.titreBloc}>
            <span className={styles.surtitre}>{NOEL.surtitre}</span>
            <span className={styles.titre}>{NOEL.titre}</span>
          </h2>
          <p className={styles.accroche}>{NOEL.accroche}</p>
        </header>

        <div className={cn(styles.cartes, styles.cartesUne)}>
          <article className={styles.carte}>
            <div className={styles.carteEntete}>
              <h3 className={styles.carteTitre}>
                Menu du dîner de Noël
              </h3>
              <div className={styles.medaille}>
                <small>Menu festif</small>
                <strong>{NOEL.prix} €</strong>
                <span>par personne</span>
              </div>
            </div>
            <MenuFete etapes={NOEL.menu} conclusion={NOEL.conclusion} niveau="h4" />
          </article>
        </div>

        <div className={cn(styles.infos, styles.infosUne)}>
          <div className={styles.info}>
            <p className={styles.encartTitre}>{NOEL.reservation}</p>
            <a className={styles.tel} href={TELEPHONE.lien}>{TELEPHONE.affiche}</a>
          </div>
        </div>

        <div className={styles.appel}>
          <BoutonReserver libelle="Réserver ma table" />
        </div>
      </div>
    </section>
  );
}
