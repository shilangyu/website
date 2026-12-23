import { z } from 'zod';

export const postMetadataSchema = z
  .object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lastUpdated: z.optional(z.coerce.date()),
    repository: z.optional(z.url()),
    discussion: z
      .object({
        reddit: z.optional(z.url()),
        hackerNews: z.optional(z.url()),
      })
      .default({}),
    tags: z.array(z.string()).min(1),
    draft: z.optional(z.boolean()).default(false),
  })
  .strict();

export const languageReviewMetadataSchema = z
  .object({
    lastUpdated: z.coerce.date(),
    draft: z.boolean().default(false),
  })
  .strict();

export type PostMetadata = z.infer<typeof postMetadataSchema>;
export type LanguageReviewMetadata = z.infer<typeof languageReviewMetadataSchema>;
