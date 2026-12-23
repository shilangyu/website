<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { fade } from 'svelte/transition';

  interface Props {
    url: string;
    scrollContainer: HTMLElement;
    children: import('svelte').Snippet;
  }

  let { url, scrollContainer, children }: Props = $props();

  // reset scroll position to the top
  afterNavigate(({ from, to }) => {
    if (!from || !to || from.url.pathname === to.url.pathname) return;

    scrollContainer.scrollTop = 0;
  });
</script>

{#key url}
  <div in:fade={{ duration: 200 }}>
    {@render children()}
  </div>
{/key}
