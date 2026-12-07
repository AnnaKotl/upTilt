import { icicleDrips } from './icicle-drips';
import {
  compactCount,
  particles,
  trajectory,
  type Season,
  type ParticlePose,
} from './season-particles';

function pose(frame: ParticlePose) {
  return {
    transform: `translate(-50%, -50%) translate(${frame.x.toFixed(3)}vw, ${frame.y.toFixed(3)}svh) scaleY(${frame.face.toFixed(3)}) rotate(${frame.angle.toFixed(2)}deg)`,
    opacity: String(Math.max(0, frame.opacity)),
  };
}

export function mountSeasonFloor(story: HTMLElement, saveData: boolean) {
  const field = story.querySelector<HTMLElement>('.season-air')!;
  const pieces = Array.from(
    field.querySelectorAll<HTMLElement>('.season-piece'),
  );
  const compact = matchMedia('(max-width:840px), (max-height:480px)');
  const portrait = matchMedia('(max-width:840px) and (orientation:portrait)');
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const season = document.documentElement.dataset.season as Season;
  const tracks = particles.map((p) => trajectory(p, season));
  const drip = season === 'winter' ? icicleDrips(field) : undefined;
  let animations: Animation[] = [];
  let started: number | undefined;
  let sleeping = false;
  let visible = false;
  let scrollFrame = 0;
  let fadeTimer = 0;

  function clear() {
    for (const animation of animations) animation.cancel();
    animations = [];
  }

  function play() {
    drip?.(visible && !reduced.matches && started !== undefined);
    clear();
    if (
      started === undefined ||
      sleeping ||
      !visible ||
      reduced.matches ||
      portrait.matches
    )
      return;
    const epoch = started;
    const elapsed = performance.now() - epoch;
    const count = compact.matches || saveData ? compactCount : pieces.length;
    for (let i = 0; i < count; i++) {
      const node = pieces[i];
      const { delay, duration, sample } = tracks[i];
      const end = pose(sample(1));
      Object.assign(node.style, end);
      if (elapsed >= delay + duration) continue;
      // Only transform and opacity are interpolated during flight. The
      // underlying style already owns the landing after the effect expires.
      const frames = Array.from({ length: 33 }, (_, k) => pose(sample(k / 32)));
      const animation = node.animate(frames, {
        delay,
        duration,
        fill: 'backwards',
      });
      animation.startTime = epoch;
      animations.push(animation);
    }
  }

  function frameFloor(live: boolean) {
    if (field.hasAttribute('data-live-floor') === live) return;
    // Late WebGL, a context fallback, or rotation can change the footprint.
    // The initial placement is resolved before the bed becomes visible.
    field.toggleAttribute('data-reframe', started !== undefined);
    field.toggleAttribute('data-live-floor', live);
  }

  function syncVisibility() {
    scrollFrame = 0;
    const t = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.25)));
    const opacity = 1 - t * t * (3 - 2 * t);
    field.style.opacity = String(opacity);
    const awake = !sleeping && !document.hidden && opacity > 0;
    if (awake === visible) return;
    visible = awake;
    story.toggleAttribute('data-hero-awake', awake);
    clearTimeout(fadeTimer);
    // Seeking the original clock on return avoids replaying a gust on scroll.
    if (awake) play();
    else {
      drip?.(false);
      if (sleeping || document.hidden) clear();
      else fadeTimer = window.setTimeout(clear, 170);
    }
  }
  function schedule() {
    if (!sleeping && !scrollFrame)
      scrollFrame = requestAnimationFrame(syncVisibility);
  }

  field.toggleAttribute('data-compact', saveData);
  story.addEventListener('scene-painted', () => frameFloor(true));
  story.addEventListener('scene-lost', () => frameFloor(false));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  compact.addEventListener('change', play);
  reduced.addEventListener('change', play);
  portrait.addEventListener('change', play);
  document.addEventListener('visibilitychange', syncVisibility);
  syncVisibility();
  return {
    frameFloor,
    start(epoch: number) {
      frameFloor(!!story.dataset.live);
      started = epoch;
      field.setAttribute('data-ground', '');
      play();
    },
    suspend() {
      sleeping = true;
      cancelAnimationFrame(scrollFrame);
      syncVisibility();
      clearTimeout(fadeTimer);
      clear();
    },
    resume() {
      sleeping = false;
      syncVisibility();
    },
  };
}
