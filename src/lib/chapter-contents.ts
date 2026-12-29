import { initReadingProgress } from './reading-progress';
import { visibleBranches } from './chapter-tree';
import { initSidebar } from './reading-sidebar';
import { setAway } from './reveal';
export function initContents() {
  const nav = document.querySelector<HTMLElement>('[data-chapter]');
  if (!nav) return;

  const rows = Array.from(nav.querySelectorAll<HTMLElement>('[data-id]'));
  const branches = rows.map(({ dataset }) => ({
    id: dataset.id!,
    parent: dataset.parent,
  }));
  const expanded = new Set(
    rows
      .filter((row) => row.querySelector('[data-branch][aria-expanded=true]'))
      .map((row) => row.dataset.id!),
  );
  const { drawer, media } = initSidebar(nav, () => {
    const current = nav.querySelector<HTMLElement>('[aria-current]')!;
    const scroller = nav.parentElement!;
    const offset =
      current.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top;
    if (offset > scroller.clientHeight - 55 || offset < 0)
      scroller.scrollTop += offset - scroller.clientHeight / 2;
  });
  initReadingProgress(nav, rows, drawer, media);
  for (const row of rows) {
    const branch = row.querySelector<HTMLButtonElement>('[data-branch]');
    if (branch)
      branch.onclick = () => {
        const id = row.dataset.id!;
        if (expanded.has(id)) expanded.delete(id);
        else expanded.add(id);
        branch.setAttribute('aria-expanded', String(expanded.has(id)));
        const visible = visibleBranches(branches, expanded);
        for (const child of rows)
          setAway(child, !visible.has(child.dataset.id!));
      };
  }
}
