<script lang="ts">
  import PageTransition from '#lib/components/PageTransition.svelte';
  import Splitter from '#lib/components/Splitter.svelte';
  import BottomPanel from '#lib/components/bottom_panel/BottomPanel.svelte';
  import Breadcrumbs from '#lib/components/breadcrumbs/Breadcrumbs.svelte';
  import type { Problem } from '#lib/problems.svelte.ts';
  import { mainContentId } from './+layout.svelte';

  interface Props {
    url: string;
    bottomDrawerOpen: boolean;
    mainElement?: HTMLElement;
    problems: Problem[];
    children: import('svelte').Snippet;
  }

  let {
    url,
    bottomDrawerOpen = $bindable(),
    mainElement = $bindable(),
    problems,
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
    <div class="main-pane">
      <div class="breadcrumbs">
        <Breadcrumbs />
      </div>

      <main bind:this={mainElement}>
        <!-- tabindex is needed to make the main content focusable for keyboard scrolling -->
        <div class="main-content" id={mainContentId} tabindex="-1">
          <PageTransition {url} scrollContainer={mainElement}>
            {@render children()}
          </PageTransition>
        </div>
      </main>
    </div>
  {/snippet}

  {#snippet b()}
    <aside><BottomPanel {problems} /></aside>
  {/snippet}
</Splitter>

<style>
  .main-pane {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .breadcrumbs {
    padding: 1rem 2rem;
  }

  main {
    flex: 1;
    padding: 0 2rem 2rem 2rem;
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
