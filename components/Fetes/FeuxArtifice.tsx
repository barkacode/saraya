import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import styles from "./fetes.module.css";

type Rayon = { x1: number; y1: number; x2: number; y2: number };

const arrondi = (n: number) => Math.round(n * 10) / 10;

function gerbe(nombre: number, depart: number, arrivee: number, decalage: number): Rayon[] {
  return Array.from({ length: nombre }, (_, i) => {
    const angle = (i / nombre) * Math.PI * 2 + decalage;
    return {
      x1: arrondi(50 + Math.cos(angle) * depart),
      y1: arrondi(50 + Math.sin(angle) * depart),
      x2: arrondi(50 + Math.cos(angle) * arrivee),
      y2: arrondi(50 + Math.sin(angle) * arrivee),
    };
  });
}

// Deux gerbes décalées dans le temps : une dorée, une blanche plus courte.
const GERBES = [
  { rayons: gerbe(14, 10, 46, 0), couleur: "currentColor", retard: 0 },
  { rayons: gerbe(14, 14, 36, 0.22), couleur: "#ffffff", retard: 0.25 },
];

export default function FeuxArtifice({ className, delai = 0 }: { className?: string; delai?: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={cn(styles.feu, className)}>
      {GERBES.map((g, k) => (
        <g
          key={k}
          stroke={g.couleur}
          fill={g.couleur}
          strokeWidth={1.4}
          strokeLinecap="round"
          style={{ "--delai": `${delai + g.retard}s` } as CSSProperties}
        >
          {g.rayons.map((r, i) => (
            <Fragment key={i}>
              <line x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
              <circle cx={r.x2} cy={r.y2} r={1.6} stroke="none" />
            </Fragment>
          ))}
        </g>
      ))}
    </svg>
  );
}
