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

<div class="js-only">
  <div class="tags-filters">
    {#each selectedTags as tag (tag)}
      <Chip onRemove={() => setSelectedTags(selectedTags.filter((t) => t !== tag))}>
        #{tag}
      </Chip>
    {/each}
  </div>
</div>

{#each filteredPosts as post (post)}
  <div class="post-heading">
    <h3 class="title"><a href={routes.blog.post(post)}>{post.meta.title}</a></h3>
    <span class="date">• {formatDate(post.meta.date)}</span>
  </div>

  <p>
    {post.meta.description}
  </p>
  <div class="tags">
    {#each post.meta.tags as tag (tag)}
      <span class="no-js-only">#{tag}</span>
      <span class="js-only">
        <TextButton
          selected={selectedTags.includes(tag)}
          onClick={() => setSelectedTags([...new Set([...selectedTags, tag])])}
        >
          <span>
            #{tag}
          </span>
        </TextButton>
      </span>
    {/each}
  </div>
  <hr />
{:else}
  <span>No posts found.</span>
{/each}

<style>
  .post-heading {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 0 0.4em;
  }

  .title {
    margin: 0;
  }

  .date {
    white-space: nowrap;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .tags-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
</style>
