import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      category: z.enum(['pro', 'academique', 'independant']).default('independant'),
      featured: z.boolean().default(false),
      dateDebut: z.string().optional(),
      dateFin: z.string().optional(),
      tags: z.array(z.string()).default([]),
      // Catégories dédiées pour alimenter automatiquement "Stack & Domaines" dans À propos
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
      link: z.string().optional(),
      cover: image().optional(),
      galerie: z
        .array(
          z.object({
            src: image(),
            alt: z.string().default(''),
          })
        )
        .default([]),
    }),
});

const musiques = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/musiques' }),
  schema: z.object({
    titre: z.string(),
    author: z.string(),
    featured: z.boolean().default(false),
    audio: z.string(),
    sheet: z.string().optional(),
    order: z.number().default(99),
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

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/experiences' }),
  schema: z.object({
    titre: z.string(),
    organisation: z.string(),
    type: z.enum(['job', 'benevolat']),
    lieu: z.string().optional(),
    dateDebut: z.string(),
    dateFin: z.string().optional(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    order: z.number().default(99),
  }),
});

export const collections = { projets, musiques, collaborateurs, experiences };
