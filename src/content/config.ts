import { defineCollection, z } from 'astro:content';

const stories = defineCollection({
  schema: z.object({
    title: z.string(),
    publishDate: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
  }),
});

export const collections = { stories };