import { z, defineCollection } from 'astro:content';

const docs = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    /** For search results, where a short title like "Apps" says too little. */
    seoTitle: z.string().optional(),
    description: z.string(),
    order: z.number(),
    section: z.string(),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    author: z.string().default('Vesta Team'),
  }),
});

export const collections = { docs, blog };
