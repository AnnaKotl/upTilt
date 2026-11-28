import { describe, it, expect } from 'vitest';
import { absoluteUrl, pageTags, socialImage } from '../../src/lib/metadata';

const site = 'https://annakotl.github.io';
const base = '/upTilt/';
const tags = (over: Partial<Parameters<typeof pageTags>[0]> = {}) =>
  pageTags(
    {
      locale: 'uk',
      path: 'knowledge/radio/waves',
      title: 'Довжина хвилі',
      description: 'Відстань між сусідніми точками в однаковій фазі.',
      ...over,
    },
    site,
    base,
  );

const value = (
  list: ReturnType<typeof pageTags>['meta'],
  key: string,
): string | undefined =>
  list.find((item) => item.property === key || item.name === key)?.content;

describe('page metadata', () => {
  it('keeps the base path inside every absolute address', () => {
    expect(absoluteUrl('uk', 'knowledge', site, base)).toBe(
      'https://annakotl.github.io/upTilt/uk/knowledge/',
    );
    const t = tags();
    for (const url of [t.canonical, ...t.alternates.map((a) => a.href)])
      expect(url.startsWith('https://annakotl.github.io/upTilt/')).toBe(true);
    expect(value(t.meta, 'og:image')).toBe(
      'https://annakotl.github.io/upTilt/media/social/uk.jpg',
    );
  });

  it('points canonical at the page itself and alternates at both locales', () => {
    const t = tags();
    expect(t.canonical).toBe(
      'https://annakotl.github.io/upTilt/uk/knowledge/radio/waves/',
    );
    expect(t.alternates.map((a) => a.hreflang)).toEqual(['uk', 'en']);
    expect(value(t.meta, 'og:url')).toBe(t.canonical);
  });

  it('carries the page description, not a site-wide one', () => {
    const a = tags();
    const b = tags({ description: 'Інше', title: 'Інше' });
    expect(value(a.meta, 'description')).not.toBe(value(b.meta, 'description'));
    expect(value(a.meta, 'og:description')).toBe(value(a.meta, 'description'));
    expect(value(a.meta, 'twitter:description')).toBe(
      value(a.meta, 'description'),
    );
  });

  it('names the locale pair the way Open Graph expects', () => {
    const uk = tags();
    expect(value(uk.meta, 'og:locale')).toBe('uk_UA');
    expect(
      uk.meta.filter((m) => m.property === 'og:locale:alternate')[0]?.content,
    ).toBe('en_US');
    expect(value(tags({ locale: 'en' }).meta, 'og:locale')).toBe('en_US');
  });

  it('calls the home page a website and a lesson an article', () => {
    expect(value(tags({ path: '' }).meta, 'og:type')).toBe('website');
    expect(value(tags().meta, 'og:type')).toBe('article');
  });

  it('asks for a large preview card', () => {
    const t = tags();
    expect(value(t.meta, 'twitter:card')).toBe('summary_large_image');
    expect(value(t.meta, 'og:image:width')).toBe('1200');
    expect(socialImage('en')).toBe('media/social/en.jpg');
  });
});
