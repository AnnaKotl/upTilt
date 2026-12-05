import { locales, pageUrl, type Locale } from './i18n';

// The site lives under a base path, so every absolute address has to go
// through pageUrl(); a hand-written one resolves nowhere.

const siteName = 'upTilt';
/** 1200x630, one per locale. JPEG: messengers do not all read webp. */
export const socialImage = (locale: Locale) => `media/social/${locale}.jpg`;

export interface PageMeta {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
}

export interface PageTags {
  title: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  meta: { property?: string; name?: string; content: string }[];
}

export function absoluteUrl(
  locale: Locale,
  path: string,
  site: URL | string,
  base?: string,
): string {
  return new URL(pageUrl(locale, path, base), site).href;
}

export function pageTags(
  { locale, path = '', title, description }: PageMeta,
  site: URL | string,
  base?: string,
): PageTags {
  const canonical = absoluteUrl(locale, path, site, base);
  const full = path ? `${title} · ${siteName}` : siteName;
  const image = new URL(
    (base ?? import.meta.env.BASE_URL).replace(/\/+$/, '') +
      '/' +
      socialImage(locale),
    site,
  ).href;
  return {
    title: full,
    canonical,
    alternates: locales.map((lang) => ({
      hreflang: lang,
      href: absoluteUrl(lang, path, site, base),
    })),
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: path ? 'article' : 'website' },
      { property: 'og:site_name', content: siteName },
      { property: 'og:title', content: full },
      { property: 'og:description', content: description },
      { property: 'og:url', content: canonical },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:locale', content: locale === 'uk' ? 'uk_UA' : 'en_US' },
      ...locales
        .filter((lang) => lang !== locale)
        .map((lang) => ({
          property: 'og:locale:alternate',
          content: lang === 'uk' ? 'uk_UA' : 'en_US',
        })),
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: full },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
    ],
  };
}
