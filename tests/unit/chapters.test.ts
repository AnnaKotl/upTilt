import { describe, expect, it } from 'vitest';
import { glossaries } from '../../src/data/glossaries';
import { topics } from '../../src/data/topics';
import { chapterEntries } from '../../src/lib/chapters';
import { knowledgeRecords } from '../../src/lib/knowledge-index';
import { locales, pageUrl } from '../../src/lib/i18n';

const indexed = new Set(knowledgeRecords().map((record) => record.url));

describe('chapter links', () => {
  it.each(topics)(
    '$id has distinct progress keys and searchable lessons and terms',
    ({ id }) => {
      const entries = chapterEntries(id);
      const keys = new Set(entries.map((row) => row.lesson.id));
      expect(keys.size).toBe(entries.length);
      expect(keys.has('intro')).toBe(false);
      const terms = glossaries[id];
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
