export function initKnowledgeSearch(
  panel: HTMLElement,
  toggle: HTMLButtonElement,
) {
  const form = panel.querySelector('form')!;
  const input = form.querySelector('input')!;
  const clear = form.querySelector<HTMLButtonElement>('[data-search-clear]')!;
  const dock = matchMedia('(max-width: 760px)');
  const inline = () => panel.hasAttribute('data-index-search') && !dock.matches;
  function setOpen(open: boolean) {
    panel.toggleAttribute('data-open', open);
    form.inert = !open && !inline();
    toggle.setAttribute('aria-expanded', String(open));
    if (open) input.focus({ preventScroll: true });
  }
  function dismiss() {
    setOpen(false);
    toggle.focus({ preventScroll: true });
  }
  function outside(target: EventTarget | null) {
    return !(
      target instanceof Node &&
      (panel.contains(target) || toggle.contains(target))
    );
  }
  setOpen(false);
  dock.addEventListener('change', () => setOpen(false));
  window.addEventListener('pagehide', () => setOpen(false));
  toggle.addEventListener('click', () => setOpen(form.inert));
  panel.querySelector('.search-shade')!.addEventListener('click', dismiss);
  panel.addEventListener('mousedown', (event) => {
    if ((event.target as Element).closest('button')) event.preventDefault();
  });
  document.addEventListener('focusin', (event) => {
    if (panel.hasAttribute('data-open') && outside(event.target))
      setOpen(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (panel.hasAttribute('data-open') && outside(event.target))
      setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !panel.hasAttribute('data-open')) return;
    event.preventDefault();
    dismiss();
  });
  function syncClear() {
    clear.hidden = !input.value;
  }
  input.addEventListener('input', syncClear);
  clear.addEventListener('click', () => {
    input.value = '';
    input.focus();
    syncClear();
  });
  if (location.pathname.endsWith('/knowledge/search/')) {
    input.value = new URLSearchParams(location.search).get('q') ?? '';
    syncClear();
    if (!input.value) setOpen(true);
  }
}
