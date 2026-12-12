import { cn } from "@/lib/utils";
import styles from "./sapin.module.css";

// Purement décoratif : la largeur se règle via className, la hauteur suit le ratio du dessin.
export default function Sapin({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn(styles.sapin, className)} />;
}
