<script lang="ts">
  import PageTransition from '#lib/components/PageTransition.svelte';
  import Splitter from '#lib/components/Splitter.svelte';
  import BottomPanel from '#lib/components/bottom_panel/BottomPanel.svelte';
  import Breadcrumbs from '#lib/components/breadcrumbs/Breadcrumbs.svelte';
  import { mainContentId } from './+layout.svelte';

  interface Props {
    url: string;
    bottomDrawerOpen: boolean;
    mainElement?: HTMLElement;
    children: import('svelte').Snippet;
  }

  let {
    url,
    bottomDrawerOpen = $bindable(),
    mainElement = $bindable(),
    children,
  }: Props = $props();
</script>

<Splitter
  direction="column"
  baselineSlot="b"
  extent={220}
  maxExtent={450}
  minExtent={100}
  hide={bottomDrawerOpen ? undefined : 'b'}
>
  {#snippet a()}
    <main bind:this={mainElement}>
      <Breadcrumbs />

      <!-- tabindex is needed to make the main content focusable for keyboard scrolling -->
      <div class="main-content" id={mainContentId} tabindex="-1">
        <PageTransition {url} scrollContainer={mainElement}>
          {@render children()}
        </PageTransition>
      </div>
    </main>
  {/snippet}

  {#snippet b()}
    <aside><BottomPanel /></aside>
  {/snippet}
</Splitter>

<style>
  main {
    padding: 2rem;
    height: 100%;
    overflow-y: auto;
    box-sizing: border-box;
  }

  aside {
    height: 100%;
  }

  .main-content {
    max-width: 56em;
    margin: 0 auto;
  }
</style>
