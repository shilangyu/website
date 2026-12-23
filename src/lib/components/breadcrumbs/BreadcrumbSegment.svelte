<script lang="ts" module>
  export const gap = '6px';
</script>

<script lang="ts">
  import { ChevronRight } from '@lucide/svelte';
  import Explorer from '../explorer/Explorer.svelte';
  import { getName, type Tree } from '../explorer/FileEntry.svelte';

  interface Props {
    isTrailing: boolean;
    entry: Tree;
    entries: Tree[];
  }

  let { isTrailing, entry, entries }: Props = $props();

  let showModal = $state(false);
</script>

<div class={['root', { trailing: isTrailing }]}>
  <a
    class="segment no-js-only"
    href={entry.href}
    style:--gap={gap}
    aria-current={isTrailing ? 'page' : undefined}
  >
    <span>{getName(entry)}</span>
    {#if !isTrailing}
      <ChevronRight size="1em" />
    {/if}
  </a>

  <span class="js-only">
    <button
      class={['segment', { highlighted: showModal }]}
      style:--gap={gap}
      aria-haspopup="dialog"
      aria-expanded={showModal}
      onclick={() => (showModal = true)}
    >
      <span>{getName(entry)}</span>
      {#if !isTrailing}
        <ChevronRight size="1em" />
      {/if}
    </button>
  </span>

  {#if showModal}
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div class="backdrop" onclick={() => (showModal = false)}></div>

    <div class="dialog">
      <Explorer {entries} />
    </div>
  {/if}
</div>

<style>
  .root {
    position: relative;
    flex: none;
    min-width: 0;
  }

  .trailing {
    flex: 0 1 auto;
  }
  .segment {
    all: unset;
    cursor: pointer;
    outline: revert;
    display: flex;
    align-items: center;
    gap: var(--gap);
    min-width: 0;

    &:hover,
    &.highlighted {
      color: var(--color-text-secondary);
    }
  }

  .segment span {
    overflow-wrap: anywhere;
  }

  .backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 9998;
  }

  .dialog {
    border: var(--color-text-primary) solid 1px;
    background-color: var(--color-background);
    position: fixed;
    z-index: 9999;
    top: 3.5rem;
    right: 1rem;
    left: 1rem;
    width: auto;
    max-height: calc(100vh - 5rem);
    max-height: calc(100dvh - 5rem);
    overflow-y: auto;
  }

  @media only screen and (min-width: 30rem) {
    .dialog {
      position: absolute;
      top: auto;
      right: auto;
      left: auto;
      width: 300px;
      max-height: none;
      overflow: visible;
    }
  }
</style>
