import { afterEach, expect, it, vi } from 'vitest';
import { initReadingProgress } from '../../src/lib/reading-progress';

afterEach(() => {
  document.body.replaceChildren();
  localStorage.clear();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function render() {
  document.body.innerHTML = `
    <nav data-root="knowledge/radio" data-statuses='["New","Opened","Viewed"]'>
      <span data-total></span><span data-fill></span>
      <ul><li data-id="waves"><button class="chapter-state"></button>
        <a aria-current="page">Waves</a></li></ul>
    </nav>
    <dialog></dialog>
    <button disabled data-mark data-undo="Undo" data-done="Done"></button>
    <div data-reading-end></div>
    <a href="#example" id="next">Next</a>
    <footer data-references></footer>`;
  const row = document.querySelector('li')!;
  const mark = document.querySelector<HTMLButtonElement>('[data-mark]')!;
  const key = 'uptilt:reading:knowledge/radio:waves';
  initReadingProgress(
    document.querySelector('nav')!,
    [row],
    document.querySelector('dialog')!,
    matchMedia('(max-width: 760px)'),
  );
  return { key, row, mark };
}
it('preserves existing progress keys and synchronizes only the active chapter', () => {
  localStorage.setItem('uptilt:reading:knowledge/radio:waves', '2');
  const { key, row, mark } = render();
  expect(mark.getAttribute('aria-pressed')).toBe('true');
  const count = document.querySelector('[data-total]')!;
  expect(count.textContent).toBe('1');
  mark.click();
  expect(count.textContent).toBe('0');
  expect(localStorage.getItem(key)).toBe('1');
  localStorage.setItem(key, '2');
  window.dispatchEvent(new StorageEvent('storage', { key: 'uptilt:theme' }));
  expect(row.dataset.state).toBe('1');
  window.dispatchEvent(new StorageEvent('storage', { key }));
  expect(row.dataset.state).toBe('2');
  expect(count.textContent).toBe('1');
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  mark.click();
  expect(row.dataset.state).toBe('1');
  expect(row.querySelector('button')!.getAttribute('aria-label')).toBe(
    'Waves · Opened',
  );
});

it('counts a short visible lesson after a pause and respects manual undo', () => {
  vi.useFakeTimers();
  const { row, mark } = render();
  expect(row.dataset.state).toBe('1');
  vi.advanceTimersByTime(5000);
  expect(row.dataset.state).toBe('2');
  mark.click();
  window.dispatchEvent(new Event('resize'));
  vi.advanceTimersByTime(5000);
  expect(row.dataset.state).toBe('1');
});
it('does not complete a direct glossary visit', () => {
  vi.useFakeTimers();
  history.replaceState(null, '', '#term-wave');
  const { row } = render();
  vi.advanceTimersByTime(5000);
  expect(row.dataset.state).toBe('1');
  history.replaceState(null, '', location.pathname);
});

it('counts a completed lesson before following a subtopic even when sources are below the viewport', () => {
  vi.useFakeTimers();
  const { row } = render();
  vi.spyOn(
    document.querySelector('[data-references]')!,
    'getBoundingClientRect',
  ).mockReturnValue(new DOMRect(0, innerHeight + 200, 100, 40));
  const next = document.querySelector<HTMLAnchorElement>('#next')!;
  next.onclick = (e) => e.preventDefault();
  next.click();
  expect(row.dataset.state).toBe('2');
});
