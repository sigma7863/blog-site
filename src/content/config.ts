import { defineCollection, z } from 'astro:content';

const contentSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  description: z.string().optional(),
});

const blog = defineCollection({
  type: 'content',
  schema: contentSchema,
});

const posts = defineCollection({
  type: 'content',
  schema: contentSchema,
});

export const collections = { blog, posts };