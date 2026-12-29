import { globSync, readFileSync, existsSync } from 'node:fs';
import { sep } from 'node:path';
import { Window } from 'happy-dom';

// Parse the rendered pages as inert fragments. Nothing is fetched or executed.
const window = new Window();
const pages = new Map();
const errors = [];
const files = globSync('dist/*/**/index.html');
for (const file of files) {
  const template = window.document.createElement('template');
  template.innerHTML = readFileSync(file, 'utf8');
  const root = template.content;
  const url = root.querySelector('link[rel="canonical"]')?.getAttribute('href');
  if (!url) throw new Error(`Missing canonical URL in ${file}`);
  const address = new URL(url);
  const expected = file
    .replaceAll(sep, '/')
    .slice('dist'.length, -'index.html'.length);
  if (!address.pathname.endsWith(expected) || pages.has(url))
    errors.push(`Invalid or duplicate canonical URL in ${file}: ${url}`);
  const anchors = new Set(
    Array.from(root.querySelectorAll('[id]'), (el) => el.id),
  );
  const links = Array.from(
    root.querySelectorAll('a[href], link[hreflang]'),
    (el) => new URL(el.getAttribute('href'), address),
  );
  // The favourites sidebar creates only saved links at runtime.
  for (const list of root.querySelectorAll('[data-group] ul[data-items]')) {
    for (const [, , href] of JSON.parse(list.getAttribute('data-items')))
      links.push(new URL(href, address));
  }
  const base = address.pathname.slice(0, -expected.length);
  pages.set(url, { address, base, anchors, links });
}
await window.happyDOM.close();

let checked = 0;
const knowledge = /\/knowledge\//;
for (const { address, base, links } of pages.values()) {
  for (const link of links) {
    if (
      link.origin !== address.origin ||
      !(knowledge.test(address.pathname) || knowledge.test(link.pathname))
    )
      continue;
    const target = pages.get(link.origin + link.pathname);
    const media =
      link.pathname.startsWith(base + '/media/') &&
      existsSync('dist' + link.pathname.slice(base.length));
    if (
      !media &&
      (!target ||
        (link.hash &&
          !target.anchors.has(decodeURIComponent(link.hash.slice(1)))))
    )
      errors.push(`${address.pathname} → ${link.pathname}${link.hash}`);
    checked++;
  }
}
if (!checked)
  throw new Error(
    'No knowledge links found. Build the site before checking links.',
  );
if (errors.length) throw new Error(errors.join('\n'));
console.log(
  `Verified ${checked} local knowledge links across ${pages.size} localized pages.`,
);
