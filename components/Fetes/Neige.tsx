"use client";

import { useEffect, useRef } from "react";

type Flocon = { x: number; y: number; r: number; v: number; a: number; phase: number; derive: number };

export default function Neige({ className, densite = 1 }: { className?: string; densite?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let largeur = 0;
    let hauteur = 0;
    let flocons: Flocon[] = [];
    let raf = 0;
    let visible = true;

    // La « profondeur » lie taille, vitesse et opacité : les flocons proches sont gros, rapides et nets.
    const creer = (enHaut: boolean): Flocon => {
      const profondeur = Math.random();
      return {
        x: Math.random() * largeur,
        y: enHaut ? -6 : Math.random() * hauteur,
        r: 0.6 + profondeur * 1.9,
        v: 0.25 + profondeur * 0.7,
        a: 0.3 + profondeur * 0.55,
        phase: Math.random() * Math.PI * 2,
        derive: 0.2 + Math.random() * 0.4,
      };
    };

    const dimensionner = () => {
      const { width, height } = canvas.getBoundingClientRect();
      // Des points de 1 à 3 px n'ont pas besoin de plus de 1,5x : on économise la mémoire du canvas.
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      largeur = width;
      hauteur = height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.fillStyle = "#fff";
      const nombre = Math.min(140, Math.round(((width * height) / 6000) * densite));
      flocons = Array.from({ length: nombre }, () => creer(false));
    };

    const dessiner = () => {
      ctx.clearRect(0, 0, largeur, hauteur);
      for (const f of flocons) {
        if (!mouvementReduit) {
          f.y += f.v;
          f.phase += 0.008;
          f.x += Math.sin(f.phase) * f.derive * 0.35;
          if (f.y > hauteur + 6) Object.assign(f, creer(true));
        }
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const boucle = () => {
      dessiner();
      raf = requestAnimationFrame(boucle);
    };

    const demarrer = () => {
      cancelAnimationFrame(raf);
      if (mouvementReduit) return dessiner(); // une neige figée, sans animation
      if (visible && !document.hidden) raf = requestAnimationFrame(boucle);
    };

    // Hors de l'écran ou onglet en arrière-plan : on arrête de dessiner.
    const observateur = new IntersectionObserver(([entree]) => {
      visible = entree.isIntersecting;
      if (visible) demarrer();
      else cancelAnimationFrame(raf);
    });
    const redimension = new ResizeObserver(() => {
      dimensionner();
      demarrer();
    });
    const changementOnglet = () => (document.hidden ? cancelAnimationFrame(raf) : demarrer());

    dimensionner();
    demarrer();
    observateur.observe(canvas);
    redimension.observe(canvas);
    document.addEventListener("visibilitychange", changementOnglet);

    return () => {
      cancelAnimationFrame(raf);
      observateur.disconnect();
      redimension.disconnect();
      document.removeEventListener("visibilitychange", changementOnglet);
    };
  }, [densite]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
