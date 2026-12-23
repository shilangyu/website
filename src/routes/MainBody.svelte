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
    --page-padding-inline: clamp(1rem, 3vw, 2rem);
    --page-padding-top: clamp(0.75rem, 2vw, 2rem);

    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .breadcrumbs {
    padding: var(--page-padding-top) var(--page-padding-inline) 0;
  }

  main {
    flex: 1;
    padding: 0 var(--page-padding-inline) var(--page-padding-inline);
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
