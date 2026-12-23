<script lang="ts">
  import type { Problem } from '#lib/problems.svelte.ts';
  import { CircleX, Info, TriangleAlert } from '@lucide/svelte';
  import PanelTab from './PanelTab.svelte';
  import { Tabs } from './tabs';

  let selectedTab: Tabs = $state(Tabs.Problems);

  interface Props {
    problems: Problem[];
  }

  let { problems }: Props = $props();
</script>

<div class="root">
  <div class="tabs-row">
    {#each Object.values(Tabs) as tab (tab)}
      <PanelTab title={tab} selected={selectedTab === tab} onClick={() => (selectedTab = tab)} />
    {/each}
  </div>

  <div class="tab-content">
    {#if selectedTab === Tabs.Problems}
      {#if problems.length === 0}
        No problems have been detected.
      {:else}
        <ul class="problems">
          {#each problems as problem (problem.id)}
            <li>
              <span class="severity">
                {#if problem.severity === 'error'}
                  <CircleX size="1em" />
                {:else if problem.severity === 'warning'}
                  <TriangleAlert size="1em" />
                {:else}
                  <Info size="1em" />
                {/if}
              </span>
              <span class="message">{problem.message}</span>
              {#if problem.source}
                <span class="source">{problem.source}</span>
              {/if}
            </li>
          {/each}
        </ul>
      {/if}
    {:else if selectedTab === Tabs.Output}
      <pre>EDITOR=nvim
VISUAL=code
SHELL=fish
OS=Linux/Arch,MacOS
TERMINAL=alacritty
TERMINAL_MULTIPLEXER=tmux
XDG_CONFIG_HOME=<a href="https://github.com/shilangyu/dotfiles" target="_blank"
          >https://github.com/shilangyu/dotfiles</a
        ></pre>
    {/if}
  </div>
</div>

<style>
  .root {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    max-height: 100%;
  }

  .tabs-row {
    display: flex;
    gap: 1rem;
    padding: 1rem 0 0 1rem;
  }

  .tab-content {
    flex: 1;
    padding: 1rem;
    overflow-y: auto;
  }

  .problems {
    display: grid;
    gap: 6px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .problems li {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 2px 8px;
    align-items: start;
  }

  .severity {
    display: flex;
    padding-top: 1px;
  }

  .message,
  .source {
    overflow-wrap: anywhere;
  }

  .source {
    grid-column: 2;
    color: var(--color-text-secondary);
    font-family: var(--font-family-mono);
    font-size: 0.85em;
  }

  pre {
    margin: 0;
  }
</style>
