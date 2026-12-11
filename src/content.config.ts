import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const insights = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/insights" }),
  schema: z.object({
    title: z.string(),
    /** Under 60 characters, for search results. */
    seoTitle: z.string(),
    description: z.string().max(160),
    category: z.enum(["Lab", "Security", "Product", "Founder journal"]),
    published: day,
    updated: day.optional(),
    /** Slug of the service this article leads to. */
    service: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
