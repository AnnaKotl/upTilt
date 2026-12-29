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
  // Optional reading and sources can extend far beyond the lesson itself.
  const end = document.querySelector<HTMLElement>(
    '[data-reading-end], [data-references]',
  )!;
  let manual = false;
  let timer = 0;
  const title = end.parentElement?.querySelector('h1');
  function nearStart() {
    return scrollY <= 1 || (title?.getBoundingClientRect().bottom ?? 0) > 0;
  }
  let fromTop = !location.hash && nearStart();
  function cancel() {
    window.clearTimeout(timer);
    timer = 0;
  }
  function atEnd() {
    return (
      fromTop &&
      !manual &&
      !document.hidden &&
      !drawer.open &&
      current.dataset.state === '1' &&
      end.getBoundingClientRect().bottom <=
        innerHeight - (media.matches ? 56 : 0) + 1
    );
  }
  function check() {
    if (!atEnd()) return cancel();
    if (timer) return;
    // Short lessons can fit entirely on screen. Allow time to read before counting them.
    timer = window.setTimeout(
      () => {
        timer = 0;
        if (atEnd()) record(2);
      },
      scrollY <= 1 ? 4500 : 850,
    );
  }
  if (mark) {
    mark.disabled = false;
    mark.onclick = () => {
      manual = true;
      cancel();
      record(current.dataset.state === '2' ? 1 : 2);
    };
  }
  // Following a search or glossary link can skip the whole article.
  window.addEventListener('hashchange', () => {
    fromTop = !location.hash && nearStart();
    check();
  });
  window.addEventListener(
    'scroll',
    () => {
      if (nearStart() && (!location.hash || scrollY <= 1)) fromTop = true;
      check();
    },
    { passive: true },
  );
  // Readers often follow the next lesson before the end timer expires.
  end.parentElement?.addEventListener('click', (event) => {
    const link = (event.target as Element).closest('a');
    if (
      link &&
      (end.compareDocumentPosition(link) & Node.DOCUMENT_POSITION_FOLLOWING) !==
        0 &&
      atEnd()
    )
      record(2);
  });
  document.addEventListener('visibilitychange', check);
  window.addEventListener('resize', check);
  window.addEventListener('pagehide', cancel);
  window.addEventListener('pageshow', check);
  drawer.addEventListener('close', check);
  new ResizeObserver(check).observe(end.parentElement!);
  new MutationObserver(check).observe(drawer, {
    attributes: true,
    attributeFilter: ['open'],
  });
  check();
}
