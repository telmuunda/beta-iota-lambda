import { useEffect, useState } from 'react';
import * as index from 'virtual:content';
import type { Loaders, NoteMeta, NoteText, PageText, ProblemMeta, ProblemText } from './content-types';
import type { Lang } from './i18n';

export type { Localised, NoteMeta, ProblemMeta, Heading } from './content-types';
export type Note = NoteMeta;
export type Problem = ProblemMeta;

/*
 * The index (titles, topics, answers) is small and bundled. Each note's and
 * problem's text is rendered at build time and fetched only when opened.
 * See scripts/vite-content-plugin.mjs.
 */
export const notes = index.notes as NoteMeta[];
export const problems = index.problems as ProblemMeta[];
const noteLoaders = index.noteLoaders as Loaders<NoteText>;
const problemLoaders = index.problemLoaders as Loaders<ProblemText>;
const pageLoaders = index.pageLoaders as Loaders<PageText>;

/**
 * undefined while loading, null if missing. Falls back to English (then Mongolian) when a text is
 * not translated. While the other language loads the current one stays up, so the page does not
 * collapse and lose the reader's place.
 */
function useText<T>(loaders: Loaders<T>, id: string, lang: Lang): T | null | undefined {
  const byLang = loaders[id];
  const loader = byLang && (byLang[lang] ?? byLang.en ?? byLang.mn);
  const [state, setState] = useState<{ id: string; value: T | null }>();
  useEffect(() => {
    if (!loader) return;
    let live = true;
    loader().then((m) => live && setState({ id, value: m.default }));
    return () => {
      live = false;
    };
  }, [id, loader]);
  if (!loader) return null;
  return state?.id === id ? state.value : undefined;
}

export const useNoteText = (id: string, lang: Lang) => useText(noteLoaders, id, lang);
export const useProblemText = (id: string, lang: Lang) => useText(problemLoaders, id, lang);
export const usePageText = (id: string, lang: Lang) => useText(pageLoaders, id, lang);

/** Changes every Monday; deterministic so everyone sees the same one. */
export function problemOfTheWeek(): ProblemMeta | undefined {
  if (!problems.length) return undefined;
  const week = Math.floor((Date.now() / 86400000 + 3) / 7);
  return problems[week % problems.length];
}
