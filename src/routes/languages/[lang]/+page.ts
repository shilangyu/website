import { error, redirect } from '@sveltejs/kit';
import type { Component } from 'svelte';
import { languageIcons } from '../icons';
import { languages } from '../languages';
import type { EntryGenerator, PageLoad } from './$types';

const reviews = import.meta.glob<Component>('../reviews/*.svx', { import: 'default' });

export const load: PageLoad = async ({ params, url }) => {
  const langNormalized = params.lang.toLowerCase();
  if (langNormalized !== params.lang) {
    redirect(301, url.toString().replace(params.lang, langNormalized));
  }

  const language = languages.find((l) => l.pathName === langNormalized);
  if (!language) {
    error(404, `Could not find language "${langNormalized}"`);
  }

  const loadReview = reviews[`../reviews/${language.review.name}.svx`];
  if (!loadReview) {
    error(500, `Could not find review component for "${langNormalized}"`);
  }

  return {
    ...language,
    ...languageIcons[language.pathName],
    review: {
      ...language.review,
      component: await loadReview(),
    },
  };
};

export const entries: EntryGenerator = () => {
  return languages.map((p) => ({ lang: p.pathName }));
};
