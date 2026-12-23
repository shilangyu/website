<script lang="ts" module>
  export const tagsFilterName = 'tags';
</script>

<script lang="ts">
  import Chip from '#lib/components/Chip.svelte';
  import TextButton from '#lib/components/TextButton.svelte';
  import { routes } from '#lib/routes.ts';
  import { formatDate } from '#lib/utils.ts';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { posts } from './posts';

  function getSelectedTags() {
    try {
      return page.url.searchParams.get(tagsFilterName)?.split(',').filter(Boolean) ?? [];
    } catch {
      return [];
    }
  }

  async function setSelectedTags(tags: string[]) {
    const url = new URL(page.url.href);
    if (tags.length > 0) {
      url.searchParams.set(tagsFilterName, tags.join(','));
    } else {
      url.searchParams.delete(tagsFilterName);
    }
    url.searchParams.sort();

    const search = url.searchParams.toString();
    await goto(`${search ? `?${search}` : url.pathname}${url.hash}`, { reset: false });
  }

  const selectedTags = $derived(getSelectedTags());

  const filteredPosts = $derived(
    posts.filter((post) => {
      if (selectedTags.length === 0) return true;
      return selectedTags.some((tag) => post.meta.tags.includes(tag));
    }),
  );
</script>

<svelte:head>
  <title>shilangyu / blog</title>
</svelte:head>

<p>
  Here you can find random blog posts with no quality guarantee. I talk about programming languages,
  mathematics, and more rarely hobbies and tutorials.
</p>

<div class="tags-filters">
  {#each selectedTags as tag (tag)}
    <Chip onRemove={() => setSelectedTags(selectedTags.filter((t) => t !== tag))}>
      #{tag}
    </Chip>
  {/each}
</div>

{#each filteredPosts as post (post)}
  <h3 class="title"><a href={routes.blog.post(post)}>{post.meta.title}</a></h3>
  • {formatDate(post.meta.date)}

  <p>
    {post.meta.description}
  </p>
  <div class="tags">
    {#each post.meta.tags as tag (tag)}
      <TextButton
        selected={selectedTags.includes(tag)}
        onClick={() => setSelectedTags([...new Set([...selectedTags, tag])])}
      >
        <span>
          #{tag}
        </span>
      </TextButton>
    {/each}
  </div>
  <hr />
{:else}
  <span>No posts found.</span>
{/each}

<style>
  .title {
    display: inline-block;
    margin-bottom: 0px;
  }

  .tags {
    display: flex;
    gap: 8px;
  }

  .tags-filters {
    display: flex;
    gap: 8px;
  }
</style>
