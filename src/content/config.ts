import { defineCollection, z } from "astro:content";

const produits = defineCollection({
  type: "content",
  schema: z.object({
    titre: z.string(),
    prix: z.number(),
    // .catch : une catégorie inconnue (ancienne fiche, faute de frappe) ne casse
    // jamais le build — l'objet bascule en « Curiosités ».
    categorie: z.enum(["Arts de la table", "Luminaires", "Petit mobilier", "Décoration", "Curiosités", "Pièces d’exception"]).catch("Curiosités"),
    statut: z.enum(["Disponible", "Réservé", "Vendu"]).default("Disponible"),
    // L'admin exige au moins 1 photo, mais une fiche incomplète ne doit
    // jamais faire tomber le build : le site affiche alors un placeholder.
    photos: z.array(z.string()).default([]),
    etat: z.string().optional(),
    dimensions: z.string().optional(),
    epoque: z.string().optional(),
    livraison: z.string().default("Emballage soigné · Envoi Mondial Relay ou Colissimo, dès 4,15 € · Retrait à Lyon gratuit"),
    date: z.coerce.date(),
  }),
});

// Articles du Journal, rédigés par Stéfani depuis /admin (Decap CMS)
const journal = defineCollection({
  type: "content",
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    resume: z.string().default(""),
    // Une couverture manquante ne doit jamais casser le build : placeholder à la place.
    couverture: z.string().optional(),
    couvertureAlt: z.string().default(""),
    brouillon: z.boolean().default(false),
  }),
});

export const collections = { produits, journal };
