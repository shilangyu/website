<script lang="ts" module>
  export const explorerTree: Tree = {
    icon: House,
    href: routes.root,
    children: [
      {
        icon: BookOpen,
        href: routes.blog.self(),
        children: [
          ...posts.map((post) => ({
            icon: BookOpenText,
            href: routes.blog.post(post),
            name: post.meta.title,
            children: [],
          })),
          {
            icon: Rss,
            href: routes.blog.rss,
            external: true,
            children: [],
          },
        ],
      },
      {
        icon: BookA,
        href: routes.languages.self(),
        children: languages
          .filter((language) => !language.review.meta.draft)
          .map((language) => ({
            icon: Languages,
            href: routes.languages.language(language),
            name: language.name,
            children: [],
          })),
      },
      {
        icon: Hammer,
        href: routes.projects,
        children: [],
      },
      {
        icon: Presentation,
        href: routes.talks,
        children: [],
      },
      {
        icon: FileBadge,
        href: routes.resume,
        external: true,
        children: [],
      },
    ],
  };
</script>

<script lang="ts">
  import { routes } from '#lib/routes.ts';
  import {
    BookA,
    BookOpen,
    BookOpenText,
    FileBadge,
    Hammer,
    House,
    Languages,
    Presentation,
    Rss,
  } from '@lucide/svelte';
  import { posts } from '../../../routes/blog/posts';
  import { languages } from '../../../routes/languages/languages';
  import FileEntry, { type Tree } from './FileEntry.svelte';

  interface Props {
    entries?: Tree[];
  }

  let { entries = [explorerTree] }: Props = $props();
</script>

{#each entries as tree (tree.href)}
  <FileEntry {tree} />
{/each}
