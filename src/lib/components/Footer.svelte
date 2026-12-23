<script lang="ts">
  import type { Problem } from '#lib/problems.svelte.ts';
  import { external, routes } from '#lib/routes.ts';
  import { page } from '$app/state';
  import { CircleX, GitBranch, Info, RefreshCw, Rss, TriangleAlert } from '@lucide/svelte';
  import TextButton from './TextButton.svelte';
  import ThemePicker from './ThemePicker.svelte';

  interface Props {
    onProblemsClick: () => void;
    mainElement?: HTMLElement;
    problems: Problem[];
    url: string;
  }

  let { onProblemsClick, mainElement, problems, url }: Props = $props();

  let line = $state(1);
  let column = $state(1);

  const refreshHref = $derived.by(() => {
    try {
      return `${page.url.pathname}${page.url.search}`;
    } catch {
      return url;
    }
  });

  function getSelectionColumn(root: HTMLElement, selection: Selection) {
    const node = selection.focusNode;
    if (!node) return 1;

    const range = document.createRange();
    const element = node instanceof Element ? node : node.parentElement;
    const block = element?.closest(
      'p, li, h1, h2, h3, h4, h5, h6, blockquote, figcaption, pre, td, th',
    );

    if (block && root.contains(block)) {
      range.selectNodeContents(block);
    } else {
      range.setStartBefore(node);
    }
    range.setEnd(node, selection.focusOffset);

    const text = range.toString();
    const lineBreak = text.lastIndexOf('\n');
    return text.slice(lineBreak + 1).length + 1;
  }

  $effect(() => {
    if (!mainElement) return;

    const updateColumn = () => {
      const selection = document.getSelection();
      if (!selection || !mainElement.contains(selection.focusNode)) {
        column = 1;
      } else {
        column = getSelectionColumn(mainElement, selection);
      }
    };

    updateColumn();
    document.addEventListener('selectionchange', updateColumn);

    return () => document.removeEventListener('selectionchange', updateColumn);
  });

  function getLineHeight(el: HTMLElement): number {
    // Source - https://stackoverflow.com/a/4515470
    // Posted by JCOC611, modified by community. See post 'Timeline' for change history
    // Retrieved 2026-12-24, License - CC BY-SA 4.0
    const temp = document.createElement(el.nodeName);
    temp.style.cssText = [
      'margin: 0',
      'padding: 0',
      `font-family: ${el.style.fontFamily || 'inherit'}`,
      `font-size: ${el.style.fontSize || 'inherit'}`,
    ].join(';');
    temp.innerHTML = 'A';

    el.parentNode!.appendChild(temp);
    const ret = temp.clientHeight;
    temp.parentNode!.removeChild(temp);

    return ret;
  }

  $effect(() => {
    if (!mainElement) return;

    const lineHeight = getLineHeight(mainElement);
    const updateLine = () => {
      line = Math.floor(mainElement.scrollTop / lineHeight) + 1;
    };

    updateLine();
    mainElement.addEventListener('scroll', updateLine, { passive: true });

    return () => mainElement.removeEventListener('scroll', updateLine);
  });

  const problemCounts = $derived({
    info: problems.filter(({ severity }) => severity === 'info').length,
    warning: problems.filter(({ severity }) => severity === 'warning').length,
    error: problems.filter(({ severity }) => severity === 'error').length,
  });
</script>

<footer>
  <TextButton href={external.repository()} ariaLabel="Repository on branch main">
    <span class="item">
      <GitBranch size="1em" /> <span class="label">main</span>
    </span>
  </TextButton>
  <span class="js-only">
    <TextButton onClick={() => location.reload()} ariaLabel="Refresh page">
      <span class="item"><RefreshCw size="1em" /></span>
    </TextButton>
  </span>
  <span class="no-js-only">
    <TextButton href={refreshHref} reload ariaLabel="Refresh page">
      <span class="item"><RefreshCw size="1em" /></span>
    </TextButton>
  </span>
  <span class="js-only">
    <TextButton onClick={onProblemsClick} ariaLabel="Toggle problems panel">
      <span class="item">
        <Info size="1em" />
        {problemCounts.info}
        <TriangleAlert size="1em" />
        {problemCounts.warning}
        <CircleX size="1em" />
        {problemCounts.error}
      </span>
    </TextButton>
  </span>
  <span class="spacer"></span>
  <span class="js-only"><ThemePicker /></span>
  <TextButton href={routes.blog.rss} external ariaLabel="RSS feed">
    <span class="item">
      <Rss size="1em" /> <span class="label">RSS</span>
    </span>
  </TextButton>
  <span class="item">Ln {line}, Col {column}</span>
  <!-- TODO: make less static? -->
  <span class="item mobile-hide">UTF-8</span>
  <span class="item mobile-hide">LF</span>
  <!-- TODO: should source code language? -->
</footer>

<style>
  footer {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 3px 8px;
    border-top: 1px solid var(--color-divider);
    min-width: 0;
    white-space: nowrap;
  }

  .item {
    display: flex;
    align-items: center;
    gap: 2px;
    white-space: nowrap;
  }

  .spacer {
    flex: 1;
    min-width: 8px;
  }

  .label,
  .mobile-hide {
    display: none;
  }

  @media only screen and (min-width: 48rem) {
    footer {
      gap: 8px;
      padding: 2px 12px;
    }

    .label {
      display: inline;
    }

    .mobile-hide {
      display: flex;
    }
  }
</style>
