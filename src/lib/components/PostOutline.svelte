<script lang="ts">
  import type { PostHeading } from '../../routes/blog/posts';

  interface Props {
    headings: PostHeading[];
  }

  let { headings }: Props = $props();

  const minDepth = $derived(headings.length ? Math.min(...headings.map(({ depth }) => depth)) : 0);
</script>

<details class="outline" open>
  <summary>Outline</summary>
  <nav aria-label="Post sections">
    <ol>
      {#each headings as heading (heading.id)}
        <li>
          <a href={`#${heading.id}`} style:--indent={heading.depth - minDepth}>
            <span class="symbol" aria-hidden="true">{'#'.repeat(heading.depth)}</span>
            <!-- Generated at build time from trusted local post source. -->
            <!-- eslint-disable-next-line svelte/no-at-html-tags -->
            <span class="title">{@html heading.html}</span>
          </a>
        </li>
      {/each}
    </ol>
  </nav>
</details>

<style>
  .outline {
    padding-bottom: 0.5rem;
  }

  summary {
    padding: 0.5rem 0.75rem;
    color: var(--color-text-secondary);
    cursor: pointer;
    font-size: 0.75em;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    user-select: none;
  }

  summary:hover {
    color: var(--color-text-primary);
  }

  ol {
    display: grid;
    gap: 2px;
    margin: 0;
    padding: 0 0.35rem;
    list-style: none;
  }

  a {
    display: flex;
    align-items: center;
    gap: 0.4em;
    padding: 3px 6px 3px calc(6px + var(--indent) * 0.75rem);
    border-radius: 4px;
    text-decoration: none;
  }

  a:hover {
    background-color: var(--color-hover);
  }

  .title {
    min-width: 0;
  }

  .title :global(code) {
    font-size: 0.9em;
  }

  .symbol {
    flex: none;
    color: var(--color-text-secondary);
    font-family: var(--font-family-mono);
    font-size: 0.7em;
    letter-spacing: -0.08em;
  }
</style>
