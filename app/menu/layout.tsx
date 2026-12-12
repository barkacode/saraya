import type { Metadata } from "next";

// La page /menu est un composant client ("use client") : Next.js n'y accepte pas d'export `metadata`.
// Ce layout serveur sert uniquement à donner à La carte ses propres balises SEO.
// Sans lui, /menu héritait du canonical de l'accueil et Google la considérait comme un doublon.

const description =
  "La carte du restaurant Saraya à Choisy-le-Roi : couscous, grillades, poissons, ojjas, lablabi, " +
  "spécialités tunisiennes et desserts maison, avec les prix.";

export const metadata: Metadata = {
  // `absolute` : titre exact, sans le gabarit « %s | Saraya Restaurant Tunisien » du layout racine.
  title: { absolute: "La carte | Saraya" },
  description,
  alternates: {
    canonical: "/menu",
  },
  // Les objets openGraph / twitter ne se fusionnent pas avec ceux du layout racine :
  // ils les remplacent, d'où la reprise complète (image, langue, nom du site).
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/menu",
    siteName: "Saraya Restaurant",
    title: "La carte | Saraya Restaurant Tunisien à Choisy-le-Roi",
    description,
    images: [
      {
        url: "/Image_Avant.jpeg",
        width: 1200,
        height: 630,
        alt: "Saraya Restaurant Tunisien — Choisy-le-Roi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "La carte | Saraya Restaurant Tunisien à Choisy-le-Roi",
    description,
    images: ["/Image_Avant.jpeg"],
  },
};

export default function MenuLayout({ children }: { children: React.ReactNode }) {
  return children;
}
