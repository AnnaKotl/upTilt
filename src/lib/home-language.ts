// Localise the static Astro shell in place. Hydrated islands listen to page-language.
const shell = [
  'body > a[href="#main"]',
  '.edge-rail',
  '.edge-tab > .action-label > span',
  '.edge-tab > .action-label > small',
  '[data-language]',
  '[data-language] b',
  '[data-model-menu]',
  '[data-aircraft-option]',
  '[data-theme-toggle]',
  '[data-library]',
  '[data-search-toggle]',
  '[data-library-search] form',
  '[data-library-search] input',
  '[data-search-clear]',
  '[data-top]',
  '[data-top] .hint',
  '.gate-fallback [aria-label]',
  '#start h2',
  '#start a',
  '#start a strong',
  '#start a span',
  '#start p',
  '#start .search-toggle span',
  '#start form',
  '#start input',
  '#start button',
  '#kit h2',
  '.kit-list a',
  '.kit-list a > span:last-child',
  '#before-flight h2',
  '.preflight-map',
  '.preflight-book .hint',
  '#before-flight a',
  '#before-flight li a span',
  'meta[name="description"]',
  'link[rel="canonical"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
];
function capture(doc: Document) {
  return shell.map((selector) =>
    Array.from(doc.querySelectorAll(selector), (node) => ({
      text: node.children.length ? null : node.textContent,
      attributes: [
        'aria-label',
        'href',
        'lang',
        'hreflang',
        'content',
        'action',
      ].flatMap((name) =>
        node.hasAttribute(name) ? [[name, node.getAttribute(name)!]] : [],
      ),
    })),
  );
}
export function initHomeLanguage() {
  const cache = new Map([[location.pathname, capture(document)]]);
  let version = 0;
  async function switchPage(href: string, push: boolean) {
    const url = new URL(href),
      turn = ++version;
    try {
      let next = cache.get(url.pathname);
      if (!next) {
        const response = await fetch(url.pathname);
        if (!response.ok) throw Error();
        const doc = new DOMParser().parseFromString(
          await response.text(),
          'text/html',
        );
        if (!doc.querySelector('[data-story]')) throw Error();
        next = capture(doc);
        cache.set(url.pathname, next);
      }
      if (turn !== version) return;
      next.forEach((group, i) =>
        document.querySelectorAll(shell[i]).forEach((node, j) => {
          const item = group[j];
          if (!item) return;
          if (item.text !== null) node.textContent = item.text;
          for (const [key, value] of item.attributes)
            node.setAttribute(key, value);
        }),
      );
      document.documentElement.lang = url.pathname.split('/').includes('uk')
        ? 'uk'
        : 'en';
      if (push) history.pushState(null, '', url);
      window.dispatchEvent(new Event('page-language'));
    } catch {
      if (turn === version) location.assign(url);
    }
  }
  window.addEventListener(
    'choose-language',
    (event) => void switchPage((event as CustomEvent<string>).detail, true),
  );
  window.addEventListener('popstate', () => {
    if (!location.pathname.split('/').includes(document.documentElement.lang))
      void switchPage(location.href, false);
  });
}
