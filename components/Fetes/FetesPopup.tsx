"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { NOEL, NOMS_FETES, REVEILLON, TELEPHONE, type Fete } from "@/data/fetes";
import { cn } from "@/lib/utils";
import BoutonReserver from "./BoutonReserver";
import FeuxArtifice from "./FeuxArtifice";
import MenuFete from "./MenuFete";
import Neige from "./Neige";
import Sapin from "./Sapin";
import styles from "./fetes.module.css";

const FOCUSABLES = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Chevron({ vers }: { vers: "gauche" | "droite" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d={vers === "gauche" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

function DiapoNoel() {
  return (
    <>
      <header className={styles.entete}>
        <Sapin className={styles.sapinG} />
        <Sapin className={styles.sapinD} />
        <h2 id="fetes-titre" className={styles.titreBloc}>
          <span className={styles.surtitre}>{NOEL.surtitre}</span>
          <span className={styles.titre}>{NOEL.titre}</span>
        </h2>
        <p className={styles.accroche}>{NOEL.accroche}</p>
      </header>
      <div className={styles.medaille}>
        <small>Menu festif</small>
        <strong>{NOEL.prix} €</strong>
        <span>par personne</span>
      </div>
      <MenuFete etapes={NOEL.menu} conclusion={NOEL.conclusion} />
      <div className={styles.encart}>
        <p className={styles.encartTitre}>{NOEL.reservation}</p>
        <a className={styles.tel} href={TELEPHONE.lien}>{TELEPHONE.affiche}</a>
      </div>
    </>
  );
}

function DiapoReveillon() {
  const [formule, setFormule] = useState<"adulte" | "enfant">("adulte");
  const menu = REVEILLON[formule];
  return (
    <>
      <header className={styles.entete}>
        <FeuxArtifice className={styles.feuG} />
        <FeuxArtifice className={styles.feuD} delai={1.3} />
        <h2 id="fetes-titre" className={styles.titreBloc}>
          <span className={styles.surtitre}>{REVEILLON.surtitre}</span>
          <span className={styles.titre}>{REVEILLON.titre}</span>
        </h2>
        <p className={styles.date}>{REVEILLON.date}</p>
        <p className={styles.ambiance}>
          {REVEILLON.ambiance.map((a) => <span key={a}>{a}</span>)}
        </p>
      </header>

      <div className={styles.formules} role="tablist" aria-label="Formules du Réveillon">
        <button type="button" role="tab" aria-selected={formule === "adulte"} className={styles.formule} onClick={() => setFormule("adulte")}>
          Menu adulte<strong>{REVEILLON.adulte.prix} €</strong><small>par personne</small>
        </button>
        <button type="button" role="tab" aria-selected={formule === "enfant"} className={styles.formule} onClick={() => setFormule("enfant")}>
          Menu enfant<strong>{REVEILLON.enfant.prix} €</strong><small>{REVEILLON.enfant.age.toLowerCase()}</small>
        </button>
      </div>
      <div role="tabpanel">
        <MenuFete etapes={menu.menu} conclusion={menu.conclusion} />
      </div>

      <div className={styles.encart}>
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
    </>
  );
}

type Props = { fetes: Fete[]; onFermer: () => void };

export default function FetesPopup({ fetes, onFermer }: Props) {
  const [index, setIndex] = useState(0);
  const [sens, setSens] = useState<1 | -1>(1);
  const cadre = useRef<HTMLDivElement>(null);
  const defile = useRef<HTMLDivElement>(null);
  const departX = useRef<number | null>(null);

  const total = fetes.length;
  const plusieurs = total > 1;
  const courante = fetes[Math.min(index, total - 1)];
  const autre = fetes[(index + 1) % total];

  const aller = useCallback(
    (cible: number, direction?: 1 | -1) => {
      if (!plusieurs) return;
      const suivant = ((cible % total) + total) % total;
      setSens(direction ?? (suivant > index ? 1 : -1));
      setIndex(suivant);
      defile.current?.scrollTo({ top: 0 });
    },
    [plusieurs, total, index],
  );

  // Ouverture : on bloque le défilement de la page et on place le focus dans la popup.
  // Fermeture : on rend le focus là où il était, sans faire sauter la page.
  useEffect(() => {
    const avant = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cadre.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = overflow;
      avant?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const clavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onFermer();
      if (e.key === "ArrowRight") return aller(index + 1, 1);
      if (e.key === "ArrowLeft") return aller(index - 1, -1);
      if (e.key !== "Tab" || !cadre.current) return;
      // Le focus reste dans la popup tant qu'elle est ouverte.
      const elements = [...cadre.current.querySelectorAll<HTMLElement>(FOCUSABLES)].filter((el) => el.offsetParent !== null);
      if (elements.length === 0) return;
      const premier = elements[0];
      const dernier = elements[elements.length - 1];
      if (e.shiftKey && document.activeElement === premier) {
        e.preventDefault();
        dernier.focus();
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault();
        premier.focus();
      }
    };
    window.addEventListener("keydown", clavier);
    return () => window.removeEventListener("keydown", clavier);
  }, [aller, index, onFermer]);

  // Balayage au doigt (pas à la souris, pour ne pas gêner la sélection de texte).
  const debutGlisse = (e: PointerEvent) => {
    departX.current = e.pointerType === "mouse" ? null : e.clientX;
  };
  const finGlisse = (e: PointerEvent) => {
    if (departX.current === null) return;
    const ecart = e.clientX - departX.current;
    departX.current = null;
    if (Math.abs(ecart) > 50) aller(index + (ecart < 0 ? 1 : -1), ecart < 0 ? 1 : -1);
  };

  return (
    <div
      className={cn(styles.fetes, styles.voile)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onFermer();
      }}
    >
      <div ref={cadre} className={styles.cadre} role="dialog" aria-modal="true" aria-labelledby="fetes-titre" tabIndex={-1}>
        {plusieurs && (
          <button type="button" className={cn(styles.fleche, styles.precedent)} onClick={() => aller(index - 1, -1)} aria-label={`Voir le menu ${NOMS_FETES[autre]}`}>
            <Chevron vers="gauche" />
            <span className={styles.flecheLegende} aria-hidden="true">{NOMS_FETES[autre]}</span>
          </button>
        )}

        <div className={cn(styles.boite, styles[courante])} onPointerDown={debutGlisse} onPointerUp={finGlisse}>
          <Neige className={styles.neige} />

          <div className={styles.haut}>
            {plusieurs && (
              <div className={styles.onglets} role="tablist" aria-label="Menus des fêtes">
                {fetes.map((fete, i) => (
                  <button key={fete} type="button" role="tab" aria-selected={i === index} className={styles.onglet} onClick={() => aller(i)}>
                    <Sapin className={styles.ongletSapin} />
                    {NOMS_FETES[fete]}
                  </button>
                ))}
              </div>
            )}
            <button type="button" className={styles.fermer} onClick={onFermer} aria-label="Fermer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>

          <div ref={defile} className={styles.defile}>
            {/* La clé force le remontage de la diapo, ce qui rejoue son animation d'entrée. */}
            <div key={courante} data-sens={sens} className={styles.diapo}>
              {courante === "noel" ? <DiapoNoel /> : <DiapoReveillon />}
            </div>

            <div className={styles.actions}>
              <BoutonReserver onClick={onFermer} />
              <Link href={`/#${courante}`} onClick={onFermer} className={cn(styles.bouton, styles.contour)}>
                <span>Voir le menu</span>
              </Link>
            </div>

            <div className={styles.pied}>
              {plusieurs && (
                <>
                  <button type="button" className={styles.flecheMobile} onClick={() => aller(index - 1, -1)} aria-label={`Voir le menu ${NOMS_FETES[autre]}`}>
                    <Chevron vers="gauche" />
                  </button>
                  <div className={styles.points}>
                    {fetes.map((fete, i) => (
                      <button key={fete} type="button" className={styles.point} aria-current={i === index} aria-label={`Menu ${NOMS_FETES[fete]}`} onClick={() => aller(i)} />
                    ))}
                  </div>
                  <span className={styles.compteur} aria-hidden="true">{index + 1} / {total}</span>
                  <button type="button" className={styles.flecheMobile} onClick={() => aller(index + 1, 1)} aria-label={`Voir le menu ${NOMS_FETES[autre]}`}>
                    <Chevron vers="droite" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {plusieurs && (
          <button type="button" className={cn(styles.fleche, styles.suivant)} onClick={() => aller(index + 1, 1)} aria-label={`Voir le menu ${NOMS_FETES[autre]}`}>
            <Chevron vers="droite" />
            <span className={styles.flecheLegende} aria-hidden="true">{NOMS_FETES[autre]}</span>
          </button>
        )}
      </div>
    </div>
  );
}
