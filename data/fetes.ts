// Menus des fêtes, repris des affiches du restaurant.
// Pour une autre année : changer les dates dans data/fetesDates.ts et les textes ici, rien d'autre.

import { FIN_NOEL, FIN_REVEILLON } from "./fetesDates";

export type Plat = { nom: string; detail?: string };
export type Etape = { titre: string; plats: Plat[] };

export type Fete = "noel" | "reveillon";
export const NOMS_FETES: Record<Fete, string> = { noel: "Noël", reveillon: "Réveillon" };

export const TELEPHONE = {
  affiche: "01 89 34 39 95",
  lien: "tel:+33189343995",
};

export const NOEL = {
  fin: FIN_NOEL,
  surtitre: "Dîner musical",
  titre: "de Noël",
  accroche: "Une soirée d'exception entre gastronomie, musique et convivialité",
  prix: 55,
  reservation: "Réservation fortement conseillée",
  menu: [
    { titre: "Mise en bouche", plats: [{ nom: "Amuse-bouches du Chef" }] },
    {
      titre: "Entrées",
      plats: [
        { nom: "Velouté de crevettes aux saveurs marines" },
        { nom: "Foie gras sur brioche délicatement toastée", detail: "Sublimé par un confit de figues" },
        { nom: "Trio d'entrées tunisiennes" },
      ],
    },
    {
      titre: "Plats au choix",
      plats: [
        { nom: "Pintade farcie", detail: "Sauce crémeuse aux champignons" },
        { nom: "Spaghetti royal aux crabes" },
        {
          nom: "Souris d'agneau confite",
          detail: "Compotée d'oignons aux fruits secs, jus de veau corsé et purée de pommes de terre maison",
        },
      ],
    },
    {
      titre: "Desserts au choix",
      plats: [{ nom: "Bûche de Noël" }, { nom: "Assida tunisienne" }, { nom: "Mille-feuille tunisien" }],
    },
  ] satisfies Etape[],
  conclusion: "Pour finir en douceur : thé à la menthe parfumé au jasmin",
};

export const REVEILLON = {
  fin: FIN_REVEILLON,
  surtitre: "Soirée du Nouvel An",
  titre: "Réveillon",
  date: "Jeudi 31 décembre 2026",
  ambiance: ["DJ", "Disco arabe", "Danseuse orientale"],
  accroche: "Une soirée d'exception entre gastronomie et festivités",
  reservation: "Réservation obligatoire",
  services: [
    { nom: "1er service", horaire: "19h30 – 22h00" },
    { nom: "2e service", horaire: "22h00 – 00h30" },
  ],
  adulte: {
    prix: 60,
    menu: [
      {
        titre: "Entrées au choix",
        plats: [{ nom: "Carpaccio de poulpe" }, { nom: "Trio d'entrées tunisiennes" }, { nom: "Œuf cocotte au foie gras" }],
      },
      {
        titre: "Plats au choix",
        plats: [
          { nom: "Linguine royales aux fruits de mer" },
          { nom: "Bar entier grillé", detail: "Pommes grenailles rôties et légumes de saison" },
          { nom: "Souris d'agneau fondante", detail: "Mousseline de pommes de terre maison, oignons confits et sauce du chef" },
        ],
      },
      {
        titre: "Desserts au choix",
        plats: [
          { nom: "Cannoli siciliens", detail: "Crème à la vanille, finition pistache ou chocolat" },
          { nom: "Tiramisu maison" },
          { nom: "Assida tunisienne" },
        ],
      },
    ] satisfies Etape[],
    conclusion: "Thé au jasmin offert",
  },
  enfant: {
    prix: 35,
    age: "Jusqu'à 12 ans inclus",
    menu: [
      {
        titre: "Entrées au choix",
        plats: [{ nom: "Mini-bretzels au fromage" }, { nom: "Œuf mimosa", detail: "Crème onctueuse aux fines herbes" }],
      },
      {
        titre: "Plats au choix",
        plats: [
          { nom: "Burger maison et frites maison" },
          { nom: "Escalope de poulet", detail: "Sauce crémeuse aux champignons et frites maison" },
        ],
      },
      { titre: "Dessert", plats: [{ nom: "Glace" }] },
    ] satisfies Etape[],
    conclusion: "Boisson incluse : Capri-Sun",
  },
  parkings: [
    { nom: "Hôtel de Ville", adresse: "10, avenue Anatole France" },
    { nom: "Orix", adresse: "12, avenue Jean Jaurès" },
    { nom: "Netto", adresse: "2, avenue Jean Jaurès" },
  ],
};
