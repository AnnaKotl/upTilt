import { setAway } from './reveal';

export function initKnowledgeSearch(panel: HTMLElement) {
  const form = panel.querySelector('form')!;
  const input = form.querySelector('input')!;
  const clear = form.querySelector<HTMLButtonElement>('[data-search-clear]')!;
  const toggles = Array.from(
    document.querySelectorAll<HTMLButtonElement>(
      `[data-search-toggle][aria-controls="${form.id}"]`,
    ),
  );
  let opener = toggles[0];
  function setOpen(open: boolean) {
    panel.toggleAttribute('data-open', open);
    form.inert = !open;
    for (const toggle of toggles)
      toggle.setAttribute('aria-expanded', String(open));
    if (open) input.focus({ preventScroll: true });
  }
  function dismiss() {
    setOpen(false);
    const visibleToggle = opener.getClientRects().length
      ? opener
      : toggles.find((toggle) => toggle.getClientRects().length);
    visibleToggle?.focus({ preventScroll: true });
  }
  function closeOutside(event: Event) {
    if (form.inert || !(event.target instanceof Node)) return;
    const target = event.target;
    if (!panel.contains(target) && !toggles.some((tab) => tab.contains(target)))
      setOpen(false);
  }
  window.addEventListener('pagehide', () => setOpen(false));
  for (const toggle of toggles) {
    toggle.addEventListener('click', () => {
      opener = toggle;
      setOpen(form.inert);
    });
  }
  panel.querySelector('.search-shade')?.addEventListener('click', dismiss);
  form.addEventListener('mousedown', (event) => {
    if ((event.target as Element).closest('button')) event.preventDefault();
  });
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('pointerdown', closeOutside);
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || form.inert) return;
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
  const motion = panel.hasAttribute('data-home-search')
    ? document.getElementById('motion')
    : null;
  if (motion) {
    const dock = matchMedia('(max-width: 760px)');
    const revealAtMotion = () => {
      const away =
        dock.matches || motion.getBoundingClientRect().top > innerHeight * 0.25;
      if (away && !form.inert) setOpen(false);
      setAway(panel, away);
    };
    revealAtMotion();
    window.addEventListener('scroll', revealAtMotion, { passive: true });
    window.addEventListener('resize', revealAtMotion);
    window.addEventListener('pageshow', revealAtMotion);
  }
}
