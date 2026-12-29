export function initReadingProgress(
  nav: HTMLElement,
  rows: HTMLElement[],
  drawer: HTMLDialogElement,
  media: MediaQueryList,
) {
  const statuses: string[] = JSON.parse(nav.dataset.statuses!);
  const current = nav
    .querySelector<HTMLElement>('[aria-current]')!
    .closest<HTMLElement>('li')!;
  const mark = document.querySelector<HTMLButtonElement>('[data-mark]');
  const prefix = 'uptilt:reading:' + nav.dataset.root + ':';
  const key = (row: HTMLElement) => prefix + row.dataset.id;
  function display(row: HTMLElement, status: number) {
    const button = row.querySelector<HTMLButtonElement>('.chapter-state')!;
    row.dataset.state = String(status);
    button.dataset.label = statuses[status];
    button.setAttribute(
      'aria-label',
      row.querySelector('a')!.textContent + ' · ' + statuses[status],
    );
    if (row === current && mark) {
      mark.setAttribute('aria-pressed', String(status === 2));
      mark.setAttribute(
        'aria-label',
        (status === 2 ? mark.dataset.undo : mark.dataset.done)!,
      );
    }
  }
  function updateCount() {
    const total = nav.querySelector('[data-total]');
    const fill = nav.querySelector<HTMLElement>('[data-fill]');
    if (!total || !fill) return;
    const viewed = rows.filter((row) => row.dataset.state === '2').length;
    total.textContent = String(viewed);
    fill.style.scale = String(viewed / rows.length) + ' 1';
  }
  function record(status: number) {
    display(current, status);
    updateCount();
    try {
      localStorage.setItem(key(current), String(status));
    } catch {}
  }
  function refresh() {
    for (const row of rows) {
      let state = Number(row.dataset.state ?? 0);
      try {
        state = Number(localStorage.getItem(key(row)));
      } catch {}
      display(row, state === 2 ? 2 : state === 1 ? 1 : 0);
    }
    if (current.dataset.state === '0') record(1);
    else updateCount();
  }
  refresh();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) refresh();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === null || event.key.startsWith(prefix)) refresh();
  });
  if (mark) {
    mark.disabled = false;
    mark.onclick = () => record(current.dataset.state === '2' ? 1 : 2);
  }
  const end = document.querySelector<HTMLElement>('[data-references]')!;
  let previous = scrollY;
  // A glossary deep link can land at the bottom without reading the page.
  let fromTop = !location.hash && !scrollY;
  window.addEventListener('hashchange', () => {
    if (location.hash === '#glossary' || location.hash.startsWith('#term-'))
      fromTop = false;
  });
  window.addEventListener(
    'scroll',
    () => {
      if (scrollY === 0) fromTop = true;
      if (
        !drawer.open &&
        current.dataset.state !== '2' &&
        fromTop &&
        scrollY > previous &&
        end.getBoundingClientRect().bottom <=
          innerHeight - (media.matches ? 56 : 0)
      )
        record(2);
      previous = scrollY;
    },
    { passive: true },
  );
}
