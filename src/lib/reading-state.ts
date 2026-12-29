export const readingPrefix = 'uptilt:reading:';

export function readingState(id: string, fallback = 0) {
  try {
    const value = localStorage.getItem(readingPrefix + id);
    return value === '2' ? 2 : value === '1' ? 1 : 0;
  } catch {
    return fallback;
  }
}

export function showState(row: HTMLElement, statuses: string[], state: number) {
  const button = row.querySelector<HTMLButtonElement>('.chapter-state')!;
  row.dataset.state = String(state);
  button.dataset.label = statuses[state];
  button.setAttribute(
    'aria-label',
    row.querySelector('a')!.textContent + ' · ' + statuses[state],
  );
}

export function showProgress(nav: HTMLElement, viewed: number, count: number) {
  const total = nav.querySelector('[data-total]');
  const fill = nav.querySelector<HTMLElement>('[data-fill]');
  if (!total || !fill) return;
  total.textContent = String(viewed);
  const size = nav.querySelector('[data-count]');
  if (size) size.textContent = String(count);
  fill.style.scale = String(count ? viewed / count : 0) + ' 1';
}
