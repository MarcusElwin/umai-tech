import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Short listing copy never replaces the full article or sharing metadata.
    shortTitle: z.string().optional(),
    summary: z.string().optional(),
    topic: z.string().optional(),
    featured: z.boolean().default(false),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).optional(),
    author: z.string().default('Marcus Elwin'),
  }),
});

export const collections = { blog };
