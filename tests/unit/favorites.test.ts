import { expect, it } from 'vitest';
import { initFavorites } from '../../src/lib/favorites';

it('mirrors pins, preserves reading state and refreshes saved links across tabs', () => {
  const key = 'knowledge/equipment:menu';
  const progress = 'uptilt:reading:' + key;
  localStorage.setItem(progress, '1');
  document.body.innerHTML = `
    <button disabled data-pin="${key}" data-add="Save" data-remove="Remove"></button>
    <button disabled data-pin="${key}" data-add="Save" data-remove="Remove"></button>
    <details data-favorites hidden><li data-favorite="${key}" hidden></li></details>`;
  initFavorites();
  const [article, row] = document.querySelectorAll('button');
  const list = document.querySelector('details')!;
  expect(list.hidden).toBe(true);
  article.click();
  expect(row.getAttribute('aria-pressed')).toBe('true');
  expect(row.getAttribute('aria-label')).toBe('Remove');
  expect(list.hidden).toBe(false);
  expect(document.querySelector('li')!.hidden).toBe(false);
  row.click();
  expect(article.getAttribute('aria-pressed')).toBe('false');
  expect(list.hidden).toBe(true);
  const storageKey = 'uptilt:favorite:' + key;
  localStorage.setItem(storageKey, '1');
  window.dispatchEvent(new StorageEvent('storage', { key: storageKey }));
  expect(list.hidden).toBe(false);
  expect(localStorage.getItem(progress)).toBe('1');
  document.body.replaceChildren();
  localStorage.clear();
});
