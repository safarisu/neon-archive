import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; // 1. Import the new loader

const stories = defineCollection({
  // 2. Add the loader to find your markdown files
  loader: glob({ pattern: "**/*.md", base: "./src/content/stories" }),
  schema: z.object({
    title: z.string(),
    publishDate: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
  }),
});

export const collections = { stories };