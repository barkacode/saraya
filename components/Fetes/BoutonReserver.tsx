import Link from "next/link";
import { TELEPHONE } from "@/data/fetes";
import { cn } from "@/lib/utils";
import styles from "./fetes.module.css";

type Props = { libelle?: string; onClick?: () => void };

// Sur téléphone, le bouton lance l'appel. Sur ordinateur, il descend à la section Contact.
// Les deux liens sont rendus, le CSS n'en affiche qu'un selon la largeur d'écran.
export default function BoutonReserver({ libelle = "Réserver", onClick }: Props) {
  return (
    <>
      <a href={TELEPHONE.lien} onClick={onClick} className={cn(styles.bouton, styles.plein, styles.mobileSeul)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
        </svg>
        <span>{libelle}</span>
      </a>
      <Link href="/#contact" onClick={onClick} className={cn(styles.bouton, styles.plein, styles.ordiSeul)}>
        <span>{libelle}</span>
      </Link>
    </>
  );
}
