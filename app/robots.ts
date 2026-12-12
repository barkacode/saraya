import type { MetadataRoute } from "next";

// Génère /robots.txt : autorise l'exploration de tout le site et indique où trouver le sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.restaurant-saraya.fr/sitemap.xml",
    host: "https://www.restaurant-saraya.fr",
  };
}
