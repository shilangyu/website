import type { PluginData } from 'mdsvex';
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
export type PostHeading = {
  id: string;
  depth: number;
  text: string;
  html: string;
};
export type Post = {
  name: string;
  meta: PostMetadata;
  headings: PostHeading[];
};

const postsData = import.meta.glob<{
  metadata: unknown;
  plugin_data: PluginData | undefined;
}>(`../../posts/*.svx`, {
  eager: true,
  query: '?data',
  import: 'default',
});
const postsContent = import.meta.glob<Component>(`../../posts/*.svx`, {
  import: 'default',
});

// sorted from newest to oldest
export const posts = Object.entries(postsData)
  .map(([path, data]) => ({
    name: path.split('/').at(-1)!.replace('.svx', ''),
    meta: postMetadataSchema.parse(data.metadata),
    headings: data.plugin_data?.toc?.headings ?? [],
    loadContent: postsContent[path]!,
  }))
  .filter((post) => !post.meta.draft || import.meta.env.DEV)
  .sort((a, b) => b.meta.date.getTime() - a.meta.date.getTime());
