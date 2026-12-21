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

export const collections = { projets, musiques };