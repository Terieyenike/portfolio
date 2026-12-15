import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string().optional(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).optional(),
      tldr: z.string().optional(),
      faq: z.array(z.object({
        question: z.string().trim().min(1),
        answer: z.string().trim().min(1),
      })).optional(),
      canonicalUrl: z.string().url().optional(),
      coverImage: image()
        .refine((img) => img.width >= 960, {
          message: "Cover image must be at least 960 pixels wide!",
        })
        .optional(),
    }),
});

const projects = defineCollection({
  type: "data",
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1).nullable(),
    outcome: z.string().min(1).nullable(),
    year: z.number().int().min(1900).nullable(),
    tags: z.array(z.string()),
    order: z.number().int(),
    status: z.enum(["draft", "published"]),
    demoLink: z.string().url().optional(),
    repositoryUrl: z.string().url().optional(),
    serverRepositoryUrl: z.string().url().optional(),
    todo: z.array(z.string().startsWith("TODO:")),
  }).superRefine((project, ctx) => {
    if (project.status === "published" && !project.description) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Published projects need a description." });
    }
  }),
});

export const collections = { blog, projects };
