import type { Topic } from './topics';

export type Bilingual = readonly [uk: string, en: string];

export interface Source {
  label: string;
  url: string;
}

export interface Lesson {
  id: string;
  title: Bilingual;
  paragraphs: readonly Bilingual[];
  children?: readonly Lesson[];
  next?: string;
  // Preserve a public address when the reading hierarchy changes.
  publishedPath?: string;
  block?: 'catalog' | 'game' | 'practice';
  detail?: {
    reference: Source;
    figure?: 'wavelength';
    caption?: Bilingual;
    related?: string;
  };
}

export function lesson(
  id: string,
  title: Bilingual,
  explanation: Bilingual,
  example: Bilingual,
  options: Pick<Lesson, 'children' | 'publishedPath' | 'detail'> = {},
): Lesson {
  return { id, title, paragraphs: [explanation, example], ...options };
}

export interface Term {
  id: string;
  code?: string;
  name: Bilingual;
  definition: Bilingual;
  lesson: string;
}

export function term(
  id: string,
  lesson: string,
  name: Bilingual,
  definition: Bilingual,
  code?: string,
): Term {
  return { id, lesson, name, definition, code };
}

export interface ChapterContent {
  bridge?: { topic: Topic['id']; lesson?: string; label: Bilingual };
  reading?: readonly Source[];
  intro: Bilingual;
  lessons: readonly Lesson[];
  terms: readonly Term[];
  first?: string;
  referencesFor?: (id: string, reference?: Source) => readonly Source[];
}
