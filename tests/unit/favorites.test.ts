import { expect, it } from 'vitest';
import { initFavorites } from '../../src/lib/favorites';

it('mirrors pins, preserves reading state and refreshes saved links across tabs', () => {
  const key = 'knowledge/equipment:menu';
  const progress = 'uptilt:reading:' + key;
  localStorage.setItem(progress, '1');
  document.body.innerHTML = `
    <button disabled data-pin="${key}" data-add="Save" data-remove="Remove"></button>
    <button disabled data-pin="${key}" data-add="Save" data-remove="Remove"></button>
`;
  let saved: string[] = [];
  initFavorites((selected) => {
    saved = [...selected];
  });
  const [article, row] = document.querySelectorAll('button');
  expect(saved).toEqual([]);
  article.click();
  expect(row.getAttribute('aria-pressed')).toBe('true');
  expect(row.getAttribute('aria-label')).toBe('Remove');
  expect(saved).toEqual([key]);
  row.click();
  expect(article.getAttribute('aria-pressed')).toBe('false');
  expect(saved).toEqual([]);
  const storageKey = 'uptilt:favorite:' + key;
  localStorage.setItem(storageKey, '1');
  window.dispatchEvent(new StorageEvent('storage', { key: storageKey }));
  expect(saved).toEqual([key]);
  expect(localStorage.getItem(progress)).toBe('1');
  document.body.replaceChildren();
  localStorage.clear();
});
