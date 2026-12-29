import { initReadingProgress } from './reading-progress';
import { visibleBranches } from './chapter-tree';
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
  initReadingProgress(nav, rows, drawer, media);
  const revealCurrent = () => {
    const current = nav.querySelector<HTMLElement>('[aria-current]')!;
    const scroller = drawer.open ? drawer : sidebar;
    const offset =
      current.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top;
    if (offset > scroller.clientHeight - 55 || offset < 0)
      scroller.scrollTop += offset - scroller.clientHeight / 2;
  };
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
        const id = row.dataset.id!;
        if (expanded.has(id)) expanded.delete(id);
        else expanded.add(id);
        branch.setAttribute('aria-expanded', String(expanded.has(id)));
        const visible = visibleBranches(branches, expanded);
        for (const child of rows)
          setAway(child, !visible.has(child.dataset.id!));
      };
  }
  const layout = () => {
    drawer.removeAttribute('data-closing');
    if (drawer.open) drawer.close();
    (media.matches ? drawer : sidebar).append(nav);
  };
  layout();
  if (!media.matches) revealCurrent();
  media.addEventListener('change', layout);
  trigger.disabled = false;
  trigger.onclick = () => {
    drawer.showModal();
    revealCurrent();
    trigger.setAttribute('aria-expanded', 'true');
    close.focus({ preventScroll: true });
  };
  const dismiss = () => closeAfterMotion(drawer, drawer, () => drawer.close());
  close.onclick = dismiss;
  nav.querySelector('[data-dictionary]')?.addEventListener('click', () => {
    if (drawer.open) drawer.close();
  });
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
