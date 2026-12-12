import type { MetadataRoute } from "next";

const SITE = "https://www.restaurant-saraya.fr";

// Génère /sitemap.xml : la liste des pages à indexer. À compléter si une nouvelle page est créée.
// Pas de `lastModified` : une date fixe deviendrait vite fausse, et une date « maintenant »
// changerait à chaque build sans que le contenu change (Google finit par l'ignorer).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/menu`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
