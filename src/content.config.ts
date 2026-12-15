import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every page and post from the old site: one Markdown file each in
// src/content/pages/. `path` is the address it is served at (no slashes
// at the ends), e.g. "about-na/faq" → /about-na/faq/
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    path: z.string(),
    type: z.enum(['page', 'post']).default('page'),
    date: z.coerce.date().optional(),
    updated: z.coerce.date().optional(),
    description: z.string().optional(),
    wpId: z.number().optional(),
    draft: z.boolean().default(false),
  }),
});

// "רק להיום" daily readings: one file per day, named MM-DD.md (12-16.md).
const jft = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/jft' }),
  schema: z.object({
    day: z.string().regex(/^\d{2}-\d{2}$/),
    dateLabel: z.string(),
    title: z.string(),
    quote: z.string(),
    source: z.string(),
    thought: z.string(),
  }),
});

export const collections = { pages, jft };
