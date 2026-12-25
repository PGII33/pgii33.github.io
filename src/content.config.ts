import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      // Ce que montre le projet. Pilote les pistes, les couleurs et le classement du site.
      domaine: z.enum(['optimisation', 'jeux', 'logiciel']),
      // Rang dans son domaine : le 1 sert de preuve sur l'accueil.
      ordre: z.number().default(99),
      // Contexte de réalisation
      category: z.enum(['pro', 'academique', 'independant']).default('independant'),
      resume: z.string().max(130),
      // Ce que Micky a fait, à la première personne
      role: z.string(),
      musique: reference('musiques').optional(),
      dateDebut: z.string(),
      // Date, ou statut : "En cours", "En pause"
      dateFin: z.string(),
      tags: z.array(z.string()).default([]),
      // Alimente automatiquement les compétences de la page À propos
      stack: z
        .object({
          langages: z.array(z.string()).default([]),
          technologies: z.array(z.string()).default([]),
          competences: z
            .object({
              web: z.array(z.string()).default([]),
              optimisation: z.array(z.string()).default([]),
              ia: z.array(z.string()).default([]),
              logiciel: z.array(z.string()).default([]),
            })
            .default({ web: [], optimisation: [], ia: [], logiciel: [] }),
        })
        .default({
          langages: [],
          technologies: [],
          competences: { web: [], optimisation: [], ia: [], logiciel: [] },
        }),
      members: z.array(z.string()).default([]),
      liens: z
        .array(
          z.object({
            type: z.enum(['jouer', 'site', 'telecharger', 'code']),
            url: z.string().url(),
            acces: z.enum(['public', 'prive', 'connexion']).default('public'),
            label: z.string().optional(),
          })
        )
        .default([]),
      // Explique pourquoi il n'y a pas de lien
      accesNote: z.string().optional(),
      cover: image(),
      // Obligatoire si la couverture n'est pas reprise dans la galerie
      coverAlt: z.string().optional(),
      // Image des listes, si la couverture y est illisible
      vignette: image().optional(),
      // Dessin affiché dans les listes à la place de l'image
      dessin: z.enum(['trajet']).optional(),
      galerie: z.array(z.object({ src: image(), alt: z.string().min(1) })).default([]),
    }),
});

const musiques = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/musiques' }),
  schema: z.object({
    titre: z.string(),
    author: z.string(),
    instrument: z.string(),
    order: z.number().default(99),
    // Durée en secondes
    duree: z.number(),
    // Version compressée, lue sur le site
    ecoute: z.string(),
    // Original, en téléchargement
    wav: z.string(),
    sheet: z.string().optional(),
    partitionDate: z.string().optional(),
    note: z.string().optional(),
    projet: reference('projets').optional(),
  }),
});

const collaborateurs = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/collaborateurs' }),
  schema: z.object({
    nom: z.string(),
    liens: z
      .array(
        z.object({
          label: z.string(), // ex: "GitHub", "LinkedIn", "VGen", "Instagram"
          url: z.string().url(),
        })
      )
      .default([]),
  }),
});

const etape = {
  titre: z.string(),
  organisation: z.string(),
  lieu: z.string().optional(),
  // "AAAA", "MM/AAAA" ou "JJ/MM/AAAA". Sans dateFin : en cours.
  dateDebut: z.string(),
  dateFin: z.string().optional(),
  description: z.string(),
};

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experiences' }),
  schema: z.object({
    ...etape,
    type: z.enum(['job', 'stage', 'benevolat']),
    tags: z.array(z.string()).default([]),
    order: z.number().default(99),
  }),
});

const formations = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/formations' }),
  schema: z.object({ ...etape, projet: reference('projets').optional() }),
});

export const collections = { projets, musiques, collaborateurs, experiences, formations };
