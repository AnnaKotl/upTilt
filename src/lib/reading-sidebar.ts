import { closeAfterMotion, setAway } from './reveal';
export function initSidebar(nav: HTMLElement, revealCurrent?: () => void) {
  const sidebar = nav.parentElement!;
  const drawer =
    document.querySelector<HTMLDialogElement>('#chapter-contents')!;
  const trigger = document.querySelector<HTMLButtonElement>('[data-contents]')!;
  const media = matchMedia('(max-width:760px)');
  const close = nav.querySelector<HTMLButtonElement>('[data-dismiss]')!;
  const tooltip = nav.querySelector<HTMLElement>('.chapter-tip')!;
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
    const top = media.matches ? box.top - 14 : box.top + 10;
    tooltip.style.top =
      Math.max(4, Math.min(top, innerHeight - tooltip.offsetHeight - 4)) + 'px';
    setAway(tooltip, false);
    timer = window.setTimeout(hide, 2300);
  }
  function status(event: Event) {
    return (event.target as Element).closest<HTMLElement>('.chapter-state');
  }
  nav.addEventListener('focusin', (event) => {
    const button = status(event);
    if (button) show(button);
  });
  nav.addEventListener('focusout', hide);
  nav.addEventListener('click', (event) => {
    const button = status(event);
    if (button) show(button);
    else hide();
  });
  nav.addEventListener('pointerover', (event) => {
    const button = status(event);
    if (button && event.pointerType === 'mouse') show(button);
  });
  nav.addEventListener('pointerout', (event) => {
    const button = status(event);
    if (
      button &&
      event.pointerType === 'mouse' &&
      !button.contains(event.relatedTarget as Node | null)
    )
      hide();
  });
  const layout = () => {
    drawer.removeAttribute('data-closing');
    if (drawer.open) drawer.close();
    hide();
    (media.matches ? drawer : sidebar).append(nav);
    if (!media.matches) revealCurrent?.();
  };
  layout();

  media.addEventListener('change', layout);
  trigger.disabled = false;
  trigger.onclick = () => {
    drawer.showModal();
    drawer.scrollTop = 0;
    revealCurrent?.();
    trigger.setAttribute('aria-expanded', 'true');
    close.focus({ preventScroll: true });
  };
  const dismiss = () =>
    closeAfterMotion(drawer, drawer, () => {
      drawer.close();
      trigger.focus({ preventScroll: true });
    });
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
  return { drawer, media };
}
