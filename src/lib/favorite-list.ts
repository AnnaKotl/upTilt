import { initFavorites } from './favorites';
import { initSidebar } from './reading-sidebar';
import {
  readingPrefix,
  readingState,
  showProgress,
  showState,
} from './reading-state';
import { setAway } from './reveal';

type Item = [id: string, title: string, href: string];

export function initFavoriteList() {
  const nav = document.querySelector<HTMLElement>('[data-favorites]')!;
  initSidebar(nav);
  const statuses: string[] = JSON.parse(nav.dataset.statuses!);
  const template = nav.querySelector<HTMLTemplateElement>('[data-row]')!;
  const groups = Array.from(
    nav.querySelectorAll<HTMLElement>('[data-group]'),
    (group) => {
      const list = group.querySelector('ul')!;
      const toggleGroup = group.querySelector('button')!;
      toggleGroup.onclick = () => {
        const open = toggleGroup.getAttribute('aria-expanded') === 'true';
        toggleGroup.setAttribute('aria-expanded', String(!open));
        setAway(list.parentElement, open);
      };
      return { group, list, items: JSON.parse(list.dataset.items!) as Item[] };
    },
  );
  const rows = new Map<string, HTMLElement>();

  function updateProgress() {
    let count = 0,
      viewed = 0;
    for (const [id, row] of rows) {
      if (row.inert) continue;
      const state = readingState(id);
      showState(row, statuses, state);
      count++;
      if (state === 2) viewed++;
    }
    showProgress(nav, viewed, count);
    setAway(nav.querySelector('[data-empty]'), count > 0);
    setAway(nav.querySelector('[data-completion]'), !count);
    // Keep the page steady when the last pin is removed.
    if (count) document.documentElement.setAttribute('data-saved', '');
  }

  function create(id: string, title: string, href: string) {
    const row = template.content.firstElementChild!.cloneNode(
      true,
    ) as HTMLElement;
    row.dataset.favorite = id;
    const link = row.querySelector('a')!;
    link.href = href;
    link.textContent = title;
    const pin = row.querySelector('button[data-pin]') as HTMLButtonElement;
    pin.disabled = false;
    pin.dataset.pin = id;
    pin.title = pin.dataset.remove + title;
    pin.setAttribute('aria-label', pin.title);
    pin.setAttribute('aria-pressed', 'true');
    pin.onclick = () => toggle(id);
    rows.set(id, row);
    return row;
  }

  const toggle = initFavorites((selected) => {
    const focused =
      document.activeElement?.closest<HTMLElement>('[data-favorite]');
    const order = focused
      ? [
          ...nav.querySelectorAll<HTMLElement>(
            '[data-group-body]:not([inert]) [data-favorite]:not([inert])',
          ),
        ]
      : [];
    for (const { group, list, items } of groups) {
      let next: HTMLElement | null = null;
      // Insert new pins in lesson order without replacing focused siblings.
      for (let i = items.length - 1; i >= 0; i--) {
        const [key, title, href] = items[i];
        const id = group.dataset.group + ':' + key;
        let row = rows.get(id);
        if (selected.has(id)) {
          if (!row) row = list.insertBefore(create(id, title, href), next);
          setAway(row, false);
          next = row;
        } else if (row && !row.inert) {
          setAway(row, true);
          const leaving = row;
          Promise.allSettled(row.getAnimations().map((a) => a.finished)).then(
            () => {
              if (!leaving.inert) return;
              leaving.remove();
              rows.delete(id);
            },
          );
        }
      }
      setAway(group, !next);
      if (!next) {
        group.querySelector('button')!.setAttribute('aria-expanded', 'true');
        setAway(list.parentElement, false);
      }
    }
    updateProgress();
    if (focused?.inert) {
      const index = order.indexOf(focused);
      const neighbor =
        order.slice(index + 1).find((row) => !row.inert) ??
        order
          .slice(0, index)
          .reverse()
          .find((row) => !row.inert);
      const target = neighbor?.querySelector('a') ?? nav.querySelector('h2')!;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  });
  // Only later pin changes should animate row heights.
  requestAnimationFrame(() =>
    requestAnimationFrame(() => nav.setAttribute('data-ready', '')),
  );
  window.addEventListener('storage', (event) => {
    if (event.key?.startsWith(readingPrefix)) updateProgress();
  });
}
