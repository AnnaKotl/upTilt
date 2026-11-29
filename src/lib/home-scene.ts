import { heroTiming } from '../data/hero-timing';
import { currentAircraft } from './aircraft';
import { initHomeLanguage, initPresentation } from './home-controls';
import { mountSeasonFloor } from './season-floor';

function refreshPosters() {
  const model = currentAircraft();
  const uk = document.documentElement.lang === 'uk';
  const label =
    model === 'seven'
      ? uk
        ? 'Коптер із відкритою карбоновою рамою'
        : 'Open-frame quadcopter'
      : uk
        ? 'Спортивний мікрокоптер із захистом пропелерів'
        : 'Ducted sport micro quadcopter';
  for (const art of document.querySelectorAll<HTMLElement>(
    '[data-aircraft-art]',
  )) {
    if (art.hasAttribute('aria-label')) art.setAttribute('aria-label', label);
    const prefix = art.dataset.aircraftArt === 'kit' ? 'kit-' : '';
    for (const img of art.querySelectorAll('img')) {
      const finish = img.classList.contains('day-image') ? 'light' : 'dark';
      const file = prefix + model + '-' + finish + '.webp';
      if (!img.src.endsWith('/' + file))
        img.src = import.meta.env.BASE_URL + 'media/study/' + file;
    }
  }
}

export function initHomeScene(story: HTMLElement) {
  const host = story.querySelector<HTMLElement>('.scene-canvas')!;
  const media = matchMedia(
    '(min-width: 841px) and (min-height: 380px) and (prefers-reduced-motion: no-preference)',
  );
  const saveData = !!(
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection?.saveData;
  const floor = mountSeasonFloor(story, saveData);
  let cleanup: (() => void) | undefined;
  let version = 0;
  let sleeping = false;
  let waiting = true;
  let timer = 0;
  let deadline = 0;
  let started = performance.now();
  story.dataset.awaiting = 'true';
  story.dataset.takeoff = String(started);

  function advance() {
    clearTimeout(timer);
    if (document.hidden || sleeping || waiting) return;
    const remaining = started + heroTiming.airborne * 1000 - performance.now();
    if (remaining > 0) timer = window.setTimeout(advance, remaining);
    else story.dataset.airborne = 'true';
  }

  function start() {
    clearTimeout(deadline);
    clearTimeout(timer);
    waiting = false;
    const root = document.documentElement;
    if (root.dataset.boot === 'pending') {
      root.dataset.boot = 'ready';
      setTimeout(() => {
        delete root.dataset.boot;
      }, 180);
    }
    started = performance.now();
    story.dataset.takeoff = String(started);
    delete story.dataset.awaiting;
    delete story.dataset.airborne;
    if (story.classList.contains('lifting')) {
      story.classList.remove('lifting');
      void story.offsetWidth;
    }
    story.classList.add('lifting');
    story.dispatchEvent(new Event('restart-intro'));
    floor.start(started);
    advance();
  }

  function ready() {
    if (!waiting || sleeping || document.hidden) return;
    const root = document.documentElement;
    const remaining =
      Number(root.dataset.bootStart ?? 0) + 420 - performance.now();
    if (root.dataset.boot === 'pending' && remaining > 0) {
      clearTimeout(timer);
      timer = window.setTimeout(ready, remaining);
    } else start();
  }

  async function sync() {
    const turn = ++version;
    cleanup?.();
    cleanup = undefined;
    if (media.matches && !saveData) {
      try {
        const { mountFlight } = await import('../graphics/flight');
        if (turn !== version || sleeping) return;
        cleanup = mountFlight(host, story);
        return;
      } catch {
        if (turn !== version) return;
        delete story.dataset.live;
      }
    }
    floor.frameFloor(false);
    const poster = story.querySelector<HTMLImageElement>(
      '.hero-machine ' +
        (document.documentElement.dataset.theme === 'light'
          ? '.day-image'
          : '.night-image'),
    );
    try {
      await poster?.decode();
    } catch {
      /* Keep the floor usable after an image error. */
    }
    if (turn === version) ready();
  }

  initHomeLanguage();
  initPresentation();
  refreshPosters();
  story.addEventListener('scene-painted', ready);
  window.addEventListener('page-language', refreshPosters);
  window.addEventListener('tour-restart', start);
  window.addEventListener('aircraft-change', () => {
    window.dispatchEvent(new Event('scene-reset'));
    refreshPosters();
    void sync();
  });
  media.addEventListener('change', sync);
  document.addEventListener('visibilitychange', () =>
    waiting ? ready() : advance(),
  );
  window.addEventListener('pagehide', () => {
    sleeping = true;
    version++;
    cleanup?.();
    cleanup = undefined;
    clearTimeout(timer);
    clearTimeout(deadline);
    floor.suspend();
  });
  window.addEventListener('pageshow', () => {
    if (!sleeping) return;
    sleeping = false;
    floor.resume();
    if (waiting) deadline = window.setTimeout(ready, 1500);
    advance();
    void sync();
  });
  deadline = window.setTimeout(ready, 1500);
  void sync();
}
