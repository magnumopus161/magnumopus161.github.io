import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\.md$/i, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.string().default('Musings'),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
    lang: z.enum(['en', 'vi']).default('en'),
    translationKey: z.string().optional(),
    tldrEn: z.string().optional(),
    tldrVi: z.string().optional(),
    vocab: z
      .array(z.object({ en: z.string(), vi: z.string() }))
      .default([]),
  }),
});

export const collections = { posts };
