import type { Component } from 'svelte';
import type { LanguageReviewMetadata } from '#lib/content-schema.ts';
import { metadata as dartReviewMetadata } from './reviews/dart.svx?metadata';
import { metadata as dummyReviewMetadata } from './reviews/dummy.svx?metadata';

export type { LanguageReviewMetadata };

export type LanguageEntry = {
  name: string;
  pathName: string;
  ratings: {
    overall: number;
    tooling: number;
    relevance: number;
  };
  review: {
    name: string;
    meta: LanguageReviewMetadata;
  };
};

export type LanguageCardEntry = LanguageEntry & {
  icon: string;
  iconDark?: string;
};

export type LanguageReviewEntry = Omit<LanguageCardEntry, 'review'> & {
  review: LanguageEntry['review'] & {
    component: Component;
  };
};

function parseReviewMetadata(raw: unknown): LanguageReviewMetadata {
  const metadata = raw as { lastUpdated: string | Date; draft?: boolean };
  return {
    lastUpdated: new Date(metadata.lastUpdated),
    draft: metadata.draft ?? false,
  };
}

const dartReviewMeta = parseReviewMetadata(dartReviewMetadata);
const dummyReviewMeta = parseReviewMetadata(dummyReviewMetadata);

export const languages: LanguageEntry[] = [
  {
    name: 'Rust',
    pathName: 'rust',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Golang',
    pathName: 'golang',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Julia',
    pathName: 'julia',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Dart',
    pathName: 'dart',
    ratings: {
      overall: 0.7,
      tooling: 0.95,
      relevance: 0.9,
    },
    review: {
      name: 'dart',
      meta: dartReviewMeta,
    },
  },
  {
    name: 'Typescript',
    pathName: 'typescript',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Python',
    pathName: 'python',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Lean',
    pathName: 'lean',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Koka',
    pathName: 'koka',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Scala',
    pathName: 'scala',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'C',
    pathName: 'c',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'C++',
    pathName: 'cpp',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Nim',
    pathName: 'nim',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'C#',
    pathName: 'csharp',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Zig',
    pathName: 'zig',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
  {
    name: 'Swift',
    pathName: 'swift',
    ratings: {
      overall: Math.random(),
      tooling: Math.random(),
      relevance: Math.random(),
    },
    review: {
      name: 'dummy',
      meta: dummyReviewMeta,
    },
  },
];
