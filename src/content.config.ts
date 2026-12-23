import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// AI-facing guides (docs/superpowers/specs/2026-12-23-ai-guides-design.md). The file name is the slug.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    kind: z.enum(['vs-shop', 'vs-diy', 'vs-app', 'service', 'area']),
    title: z.string(),
    description: z.string().max(160),
    keyword: z.string(),
    competitors: z.array(z.string()).optional(),
    area: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5),
    sources: z.array(z.object({ url: z.string().url(), checked: z.coerce.date() })).optional(),
    related: z.array(z.string()).max(4),
  }),
});

export const collections = { guides };
