import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown/MDX file = one entry. Adding a project, post or country never touches page code.

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    cover: image().optional(),    // card thumbnail, path relative to the .mdx file
    url: z.string().optional(),   // if set, the card opens this site instead of the case study
    title: z.string(),
    summary: z.string(),          // one sentence, shown on cards
    role: z.string(),
    dates: z.string(),
    stack: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),   // e.g. ML, Chemistry, Product
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    status: z.enum(['live', 'in-progress', 'archived']).default('in-progress'),
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const travel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/travel' }),
  schema: z.object({
    name: z.string(),
    id: z.string(),               // ISO 3166-1 numeric, matches world-atlas feature ids ("764" = Thailand)
    lat: z.number(),              // marker position; also what makes tiny countries (Singapore) clickable
    lon: z.number(),
    year: z.number().optional(),
    impression: z.string(),       // the one sentence
    photos: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { projects, blog, travel };
