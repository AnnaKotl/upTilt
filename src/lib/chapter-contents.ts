import { closeAfterMotion, setAway } from './reveal';

export function initContents() {
  const nav = document.querySelector<HTMLElement>('[data-chapter]');
  if (!nav) return;
  const sidebar = nav.parentElement!;
  const drawer =
    document.querySelector<HTMLDialogElement>('#chapter-contents')!;
  const trigger = document.querySelector<HTMLButtonElement>('[data-contents]')!;
  const media = matchMedia('(max-width:760px)');
  const close = nav.querySelector<HTMLButtonElement>('[data-dismiss]')!;
  const tooltip = nav.querySelector<HTMLElement>('.chapter-tip')!;
  const statuses: string[] = JSON.parse(nav.dataset.statuses!);
  const rows = Array.from(nav.querySelectorAll<HTMLElement>('[data-id]'));
  const current = nav
    .querySelector<HTMLElement>('[aria-current]')!
    .closest<HTMLElement>('li')!;
  const mark = document.querySelector<HTMLButtonElement>('[data-mark]');
  const key = (row: HTMLElement) =>
    'uptilt:reading:' + nav.dataset.root + ':' + row.dataset.id;
  let timer = 0;
  function hide() {
    window.clearTimeout(timer);
    setAway(tooltip, true);
  }
  function show(button: HTMLElement) {
    window.clearTimeout(timer);
    tooltip.textContent = button.dataset.label!;
    const box = button.getBoundingClientRect();
    tooltip.style.left =
      (media.matches ? box.left + 8 : box.left - tooltip.offsetWidth - 4) +
      'px';
    tooltip.style.top =
      (media.matches ? Math.max(4, box.top - 14) : box.top + 10) + 'px';
    setAway(tooltip, false);
    timer = window.setTimeout(hide, 2300);
  }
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
  function record(status: number) {
    display(current, status);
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
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', refresh);
  if (mark) {
    mark.disabled = false;
    mark.onclick = () => record(current.dataset.state === '2' ? 1 : 2);
  }
  const end = document.querySelector<HTMLElement>('[data-references]')!;
  let previous = scrollY;
  // A glossary deep link can land at the bottom without reading the page.
  let fromTop = !location.hash && !scrollY;
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#term-')) fromTop = false;
  });
  window.addEventListener(
    'scroll',
    () => {
      const bottom = end.getBoundingClientRect().bottom;
      if (scrollY === 0) fromTop = true;
      if (
        !drawer.open &&
        current.dataset.state !== '2' &&
        fromTop &&
        scrollY > previous &&
        bottom <= innerHeight - (media.matches ? 56 : 0)
      )
        record(2);
      previous = scrollY;
    },
    { passive: true },
  );
  for (const row of rows) {
    const button = row.querySelector<HTMLButtonElement>('.chapter-state')!;
    button.onfocus = button.onclick = () => show(button);
    button.onpointerenter = (event) => {
      if (event.pointerType === 'mouse') show(button);
    };
    button.onpointerleave = (event) => {
      if (event.pointerType === 'mouse') hide();
    };
    button.onblur = hide;
    const branch = row.querySelector<HTMLButtonElement>('[data-branch]');
    if (branch)
      branch.onclick = () => {
        const expanded = branch.getAttribute('aria-expanded') === 'true';
        branch.setAttribute('aria-expanded', String(!expanded));
        for (const child of rows)
          if (child.dataset.parent === row.dataset.id) setAway(child, expanded);
      };
  }
  const layout = () => {
    drawer.removeAttribute('data-closing');
    if (drawer.open) drawer.close();
    (media.matches ? drawer : sidebar).append(nav);
  };
  layout();
  media.addEventListener('change', layout);
  trigger.disabled = false;
  trigger.onclick = () => {
    drawer.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    close.focus({ preventScroll: true });
  };
  const dismiss = () => closeAfterMotion(drawer, drawer, () => drawer.close());
  close.onclick = dismiss;
  drawer.oncancel = (event) => {
    event.preventDefault();
    dismiss();
  };
  drawer.onclose = () => {
    hide();
    trigger.setAttribute('aria-expanded', 'false');
  };
  drawer.onclick = (event) => {
    if (
      event.target === drawer &&
      event.clientX < drawer.getBoundingClientRect().left
    )
      dismiss();
  };
  document.addEventListener('scroll', hide, true);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hide();
  });
}
