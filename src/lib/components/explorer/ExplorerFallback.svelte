<script lang="ts">
  import { explorerTree } from './Explorer.svelte';
  import { getName, type Tree } from './FileEntry.svelte';

  interface Props {
    entries?: Tree[];
  }

  let { entries = [explorerTree] }: Props = $props();

  function flatten(entries: Tree[]): Tree[] {
    return entries.flatMap((entry) => [entry, ...flatten(entry.children)]);
  }

  const links = $derived(flatten(entries));
</script>

<ul class="root">
  {#each links as entry (entry.href)}
    <li>
      <a href={entry.href} rel={entry.external ? 'external' : undefined}>{getName(entry)}</a>
    </li>
  {/each}
</ul>

<style>
  .root {
    display: grid;
    gap: 2px;
    margin: 0;
    padding: 0.5rem 0.75rem;
    list-style: none;
  }

  a {
    display: block;
    padding: 2px 4px;
    border-radius: 4px;
  }

  a:hover {
    background-color: var(--color-hover);
  }
</style>
