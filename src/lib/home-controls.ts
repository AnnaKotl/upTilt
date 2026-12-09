import { demoDurationMs } from '../data/radio-demo';
import { setAway } from './reveal';

export function initPresentation() {
  const button = document.querySelector<HTMLButtonElement>('[data-tour]')!;
  const last = document.querySelector<HTMLElement>('[data-tour-end]')!;
  const stops = ['hero', 'start', 'motion', 'anatomy', 'radio', 'display'].map(
    (id) => document.getElementById(id)!,
  );
  const dwell = [5300, 6800, 12300, 3200, demoDurationMs + 4500, 8500];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const stopPosition = (node: HTMLElement) => {
    const live =
      !reduced.matches && document.querySelector('[data-story][data-live]');
    const offset =
      live && node.id === 'motion'
        ? node.offsetHeight * 0.09
        : live && node.id === 'radio'
          ? innerHeight * 0.16
          : 0;
    return node.getBoundingClientRect().top + scrollY + offset;
  };
  const positionAt = (index: number) =>
    index === stops.length
      ? document.documentElement.scrollHeight - innerHeight
      : stopPosition(stops[index]);
  let atEnd = false,
    playing = false,
    frame = 0;
  function paint() {
    const uk = document.documentElement.lang === 'uk';
    setAway(button, !atEnd && !playing);
    button.setAttribute('aria-pressed', String(playing));
    const title = playing
      ? uk
        ? 'Зупинити демонстрацію'
        : 'Stop the tour'
      : uk
        ? 'Повторити демонстрацію'
        : 'Replay the tour';
    button.setAttribute('aria-label', title);
    button.querySelector('.action-label > span')!.textContent = title;
    button.querySelector('.action-label > small')!.textContent = playing
      ? uk
        ? 'Зупинити'
        : 'Stop'
      : uk
        ? 'Повторити'
        : 'Replay';
  }
  const end = new IntersectionObserver(
    ([entry]) => {
      atEnd = entry.intersectionRatio === 1;
      paint();
    },
    { threshold: 1 },
  );
  end.observe(last);
  paint();
  const items = document.querySelectorAll<HTMLElement>('[data-prep-reveal]');
  if (items.length && !reduced.matches) {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute('data-prep-wait');
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.1 },
    );
    for (const item of items) {
      if (item.getBoundingClientRect().top > innerHeight)
        item.setAttribute('data-prep-wait', '');
      reveal.observe(item);
    }
  }
  function stop() {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(frame);
    paint();
  }
  function start() {
    playing = true;
    paint();
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.dispatchEvent(new Event('tour-restart'));
    let index = 0,
      time = 0,
      prior = performance.now();
    function tick(now: number) {
      time += Math.min(now - prior, 100);
      prior = now;
      if (document.hidden) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const moving = Math.max(0, time - dwell[index]);
      if (moving > 0) {
        const t = Math.min(1, moving / (reduced.matches ? 1 : 2900));
        const ease = t * t * (3 - 2 * t);
        window.scrollTo({
          top: positionAt(index) * (1 - ease) + positionAt(index + 1) * ease,
          behavior: 'instant',
        });
        if (t === 1) {
          index++;
          time = 0;
          if (index === stops.length) {
            stop();
            return;
          }
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  button.addEventListener('click', () => (playing ? stop() : start()));
  for (const event of ['wheel', 'scene-reset', 'pagehide'])
    window.addEventListener(event, stop, { passive: true });
  window.addEventListener('touchmove', stop, { passive: true });
  document.addEventListener('pointerdown', (e) => {
    if (
      !(e.target as Element).closest(
        '[data-tour], [data-language], [role="switch"]',
      )
    )
      stop();
  });
  document.addEventListener('keydown', (e) => {
    if (
      [
        'Escape',
        'ArrowDown',
        'ArrowUp',
        'Tab',
        'PageDown',
        'PageUp',
        'Home',
        'End',
        ' ',
      ].includes(e.key) &&
      !(e.key === ' ' && e.target === button)
    )
      stop();
  });
  window.addEventListener('page-language', paint);
}
