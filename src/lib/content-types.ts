import type { Lang, Topic } from './i18n';

export interface Localised<T> {
  en: T;
  mn?: T;
}

export interface NoteMeta {
  id: string;
  topic: Topic;
  order: number;
  sim?: string;
  authors: string[];
  title: Localised<string>;
  summary: Localised<string>;
  langs: Lang[];
}

export interface ProblemMeta {
  id: string;
  number: number;
  topic: Topic;
  difficulty: number;
  answer?: number;
  unit?: string;
  tolerance: number;
  source?: string;
  sim?: string;
  notes: string[];
  authors: string[];
  title: Localised<string>;
  langs: Lang[];
}

export interface Heading {
  id: string;
  text: string;
}

/** Pre-rendered HTML, in one language. */
export interface NoteText {
  title: string;
  html: string;
  headings: Heading[];
}
export type PageText = NoteText;
export interface ProblemText {
  statement: string;
  hint: string;
  solution: string;
}

export type Loader<T> = () => Promise<{ default: T | null }>;
/** id → language → loader */
export type Loaders<T> = Record<string, Partial<Record<Lang, Loader<T>>>>;
