import { describe, expect, it } from 'vitest';
import { content } from '../../src/data/chapters';
import { topics } from '../../src/data/topics';
import { chapters } from '../../src/lib/chapters';
import { knowledgeRecords } from '../../src/lib/knowledge-index';
import { locales, pageUrl } from '../../src/lib/i18n';

const chapterEntries = (id: string) =>
  chapters.find((chapter) => chapter.topic.id === id)!.entries;
const indexed = new Set(knowledgeRecords().map((record) => record.url));

describe('chapter links', () => {
  it.each(topics)(
    '$id has distinct progress keys and searchable lessons and terms',
    ({ id }) => {
      const entries = chapterEntries(id);
      const keys = new Set(entries.map((row) => row.lesson.id));
      expect(keys.size).toBe(entries.length);
      expect(keys.has('intro')).toBe(false);
      const terms = content[id].terms;
      expect(terms.length).toBeGreaterThan(0);
      expect(new Set(terms.map((term) => term.id)).size).toBe(terms.length);
      for (const locale of locales) {
        for (const { path, parent } of entries) {
          if (parent) expect(keys.has(parent)).toBe(true);
          expect(indexed.has(pageUrl(locale, path))).toBe(true);
        }
        for (const term of terms) {
          expect(keys.has(term.lesson)).toBe(true);
          expect(
            indexed.has(
              pageUrl(locale, 'knowledge/' + id) + '#term-' + term.id,
            ),
          ).toBe(true);
        }
      }
    },
  );
  it('keeps the original radio URL when grouping reflection with surroundings', () => {
    expect(
      chapterEntries('radio').find((row) => row.lesson.id === 'reflection'),
    ).toMatchObject({
      parent: 'surroundings',
      path: 'knowledge/radio/waves/reflection',
    });
  });
});

it('indexes moved material under its lesson in both languages', () => {
  for (const locale of locales) {
    for (const path of [
      'equipment/radios/',
      'equipment/controls/menu/',
      'simulators/catalog/ufds/',
      'firmware/betaflight/#betaflight-app',
      'firmware/edgetx/#edgetx-interface',
      'firmware/versions-and-backups/#inav',
    ]) {
      expect(indexed.has(pageUrl(locale, 'knowledge') + path)).toBe(true);
    }
  }
});

it.each(chapters)(
  'connects deeper notes to real branches and stable public URLs in $root',
  (chapter) => {
    const nested = chapter.entries.filter((entry) => entry.parent);
    expect(nested.length).toBeGreaterThanOrEqual(3);
    for (const entry of nested) {
      expect(chapter.byId.get(entry.parent!)?.lesson.children).toContain(
        entry.lesson,
      );
      if (!entry.lesson.publishedPath)
        expect(entry.trail.at(-2)?.path).toBe(
          chapter.byId.get(entry.parent!)?.path,
        );
    }
  },
);

it('keeps each simulator pinnable, with a route back to the first laps', () => {
  const sims = chapterEntries('simulators').filter(
    (entry) => entry.lesson.block === 'game',
  );
  expect(sims).toHaveLength(7);
  for (const entry of sims) {
    expect(entry.parent).toBe('catalog');
    expect(entry.lesson.next).toBe('first-laps');
    expect(entry.sources.length).toBeGreaterThan(0);
  }
});
