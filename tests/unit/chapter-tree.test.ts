import { expect, it } from 'vitest';
import type { ChapterContent, Lesson } from '../../src/data/chapter';
import { topics } from '../../src/data/topics';
import { studyTitles } from '../../src/data/study-titles';
import { signalNotes } from '../../src/data/radio-study';
import { buildChapter, chapters } from '../../src/lib/chapters';
import { activeBranches, visibleBranches } from '../../src/lib/chapter-tree';
import { knowledgeRecords } from '../../src/lib/knowledge-index';

const title = ['Назва', 'Title'] as const;
const leaf: Lesson = { id: 'leaf', title, paragraphs: [title] };
const data: ChapterContent = {
  intro: title,
  terms: [],
  lessons: [
    {
      ...leaf,
      id: 'outer',
      children: [
        { ...leaf, id: 'inner', children: [leaf] },
        { ...leaf, id: 'peer' },
      ],
    },
    { ...leaf, id: 'other' },
  ],
};

it('opens every ancestor, and hides descendants without losing nested choices', () => {
  const { entries } = buildChapter(topics[0], data);
  const rows = entries.map(({ lesson, parent }) => ({ id: lesson.id, parent }));
  expect(entries[2]).toMatchObject({ depth: 2, slug: 'outer/inner/leaf' });
  expect(entries[2].trail.map((c) => c.path)).toEqual(
    entries.slice(0, 3).map((e) => e.path),
  );
  const expanded = activeBranches(rows, 'leaf');
  expect(visibleBranches(rows, expanded).size).toBe(5);
  expanded.delete('outer');
  expect([...visibleBranches(rows, expanded)]).toEqual(['outer', 'other']);
  expanded.add('outer');
  expect(visibleBranches(rows, expanded).has('leaf')).toBe(true);
  expanded.delete('inner');
  expect([...visibleBranches(rows, expanded)]).toEqual([
    'outer',
    'inner',
    'peer',
    'other',
  ]);
});

it('rejects ambiguous reading keys, invalid addresses and unresolved links at build time', () => {
  const build = (overrides: Partial<ChapterContent>) =>
    buildChapter(topics[0], { ...data, ...overrides });
  expect(() => build({ lessons: [leaf, leaf] })).toThrow(/duplicate lesson/);
  expect(() => build({ lessons: [{ ...leaf, id: 'intro' }] })).toThrow(
    /invalid/,
  );
  expect(() =>
    build({ lessons: [{ ...leaf, publishedPath: '../leaf' }] }),
  ).toThrow(/invalid/);
  expect(() =>
    build({
      lessons: [leaf, { ...leaf, id: 'second', publishedPath: 'leaf' }],
    }),
  ).toThrow(/duplicate path/);
  expect(() =>
    build({ lessons: [{ ...leaf, publishedPath: 'missing/leaf' }] }),
  ).toThrow(/missing parent/);
  expect(() => build({ first: 'missing' })).toThrow(/unknown lesson/);
  expect(() =>
    build({
      terms: [{ id: 'a', lesson: 'missing', name: title, definition: title }],
    }),
  ).toThrow(/unknown lesson/);
});

it('keeps public destinations from the homepage and radio diagrams and one search record per URL', () => {
  const pages = new Set(
    chapters.flatMap((c) => c.entries.map((entry) => entry.path)),
  );
  for (const path of Object.keys(studyTitles))
    expect(pages.has('knowledge/' + path)).toBe(true);
  for (const note of Object.values(signalNotes))
    expect(pages.has('knowledge/radio/' + note.lesson)).toBe(true);
  const urls = knowledgeRecords().map((record) => record.url);
  expect(new Set(urls).size).toBe(urls.length);
});
