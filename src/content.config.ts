import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    hero: z.string().optional(),
    heroAlt: z.string().optional(),
    difficulty: z.number().int().min(1).max(10).optional(),
    timeHours: z.number().positive().optional(),
    estCost: z.number().nonnegative().optional(),
    toolsCount: z.number().int().nonnegative().optional(),
    plan: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/reviews" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    product: z.string(),
    brand: z.string(),
    asin: z.string().regex(/^[A-Z0-9]{10}$/, "ASIN must be 10 chars A-Z/0-9"),
    rating: z.number().min(1).max(5),
    priceTier: z.enum(["$", "$$", "$$$", "$$$$"]),
    summary: z.string(),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
    hero: z.string().optional(),
    heroAlt: z.string().optional(),
    category: z.string().optional(),
    lastChecked: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

const plans = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/plans" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pdf: z.string(),
    projectSlug: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, reviews, plans };
