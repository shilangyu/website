import type { PluginData } from 'mdsvex';
import type { Component } from 'svelte';
import type { PostMetadata } from '#lib/content-schema.ts';

export type { PostMetadata };
export type PostHeading = {
  id: string;
  depth: number;
  text: string;
  html: string;
};
export type Post = {
  name: string;
  meta: PostMetadata;
  loadContent: () => Promise<Component>;
  loadHeadings: () => Promise<PostHeading[]>;
};

const postsMetadata = import.meta.glob<unknown>(`../../posts/*.svx`, {
  eager: true,
  query: '?metadata',
  import: 'metadata',
});
const postsData = import.meta.glob<{
  plugin_data: PluginData | undefined;
}>(`../../posts/*.svx`, {
  query: '?data',
  import: 'default',
});
const postsContent = import.meta.glob<Component>(`../../posts/*.svx`, {
  import: 'default',
});

type RawPostMetadata = {
  title: string;
  description: string;
  date: string | Date;
  lastUpdated?: string | Date;
  repository?: string;
  discussion?: {
    reddit?: string;
    hackerNews?: string;
  };
  tags: string[];
  draft?: boolean;
};

function parsePostMetadata(raw: unknown): PostMetadata {
  const metadata = raw as RawPostMetadata;
  return {
    title: metadata.title,
    description: metadata.description,
    date: new Date(metadata.date),
    ...(metadata.lastUpdated ? { lastUpdated: new Date(metadata.lastUpdated) } : {}),
    ...(metadata.repository ? { repository: metadata.repository } : {}),
    discussion: metadata.discussion ?? {},
    tags: metadata.tags,
    draft: metadata.draft ?? false,
  };
}

// sorted from newest to oldest
export const posts: Post[] = Object.entries(postsMetadata)
  .map(([path, metadata]) => ({
    name: path.split('/').at(-1)!.replace('.svx', ''),
    meta: parsePostMetadata(metadata),
    loadContent: postsContent[path]!,
    loadHeadings: async () => (await postsData[path]!()).plugin_data?.toc?.headings ?? [],
  }))
  .filter((post) => !post.meta.draft || import.meta.env.DEV)
  .sort((a, b) => b.meta.date.getTime() - a.meta.date.getTime());
