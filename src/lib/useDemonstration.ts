import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue';

export function useDemonstration(
  count: number,
  interval: number,
  mode: 'hover' | 'manual' = 'hover',
) {
  const frame = ref(0);
  const surface = ref<HTMLElement>();
  const visible = ref(false);
  const reduced = ref(false);
  const inspecting = ref(false);
  const hovering = ref(false);
  const background = ref(true);
  const running = computed(
    () =>
      visible.value && !reduced.value && !inspecting.value && !background.value,
  );
  watchEffect((cleanup) => {
    if (!running.value || hovering.value) return;
    const timer = window.setInterval(() => {
      frame.value = (frame.value + 1) % count;
    }, interval);
    cleanup(() => window.clearInterval(timer));
  });
  onMounted(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => {
      reduced.value = motion.matches;
    };
    const visibility = () => {
      background.value = document.hidden;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.value = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      },
      { threshold: [0, 0.35] },
    );
    const element = surface.value!;
    const hover = (event: PointerEvent) => {
      if (event.pointerType !== 'touch')
        hovering.value = event.type === 'pointerenter';
    };
    const manual = () => {
      inspecting.value = true;
    };
    const startDrag = (event: PointerEvent) => {
      if ((event.target as Element).closest('input, [data-drag]')) manual();
    };
    if (mode === 'hover') {
      element.addEventListener('pointerenter', hover);
      element.addEventListener('pointerleave', hover);
    } else {
      element.addEventListener('pointerdown', startDrag);
      element.addEventListener('click', manual);
      element.addEventListener('input', manual);
      element.addEventListener('focusin', manual);
    }
    observer.observe(element);
    preference();
    visibility();
    motion.addEventListener('change', preference);
    document.addEventListener('visibilitychange', visibility);
    dispose = () => {
      observer.disconnect();
      element.removeEventListener('pointerdown', startDrag);
      element.removeEventListener('click', manual);
      element.removeEventListener('input', manual);
      element.removeEventListener('focusin', manual);
      element.removeEventListener('pointerenter', hover);
      element.removeEventListener('pointerleave', hover);
      motion.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', visibility);
    };
  });
  let dispose: () => void;
  onBeforeUnmount(() => dispose?.());
  return { frame, surface, running, inspecting };
}
