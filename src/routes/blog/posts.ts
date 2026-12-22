import type { Component } from 'svelte';
import { z } from 'zod';

const postMetadataSchema = z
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

export type PostMetadata = z.infer<typeof postMetadataSchema>;
export type Post = {
  name: string;
  meta: PostMetadata;
};

const postsMetadata = import.meta.glob<unknown>(`../../posts/*.svx`, {
  eager: true,
  query: '?metadata',
  import: 'metadata',
});
const postsContent = import.meta.glob<Component>(`../../posts/*.svx`, {
  import: 'default',
});

// sorted from newest to oldest
export const posts = Object.entries(postsMetadata)
  .map(([path, metadata]) => ({
    name: path.split('/').at(-1)!.replace('.svx', ''),
    meta: postMetadataSchema.parse(metadata),
    loadContent: postsContent[path]!,
  }))
  .filter((post) => !post.meta.draft || import.meta.env.DEV)
  .sort((a, b) => b.meta.date.getTime() - a.meta.date.getTime());
