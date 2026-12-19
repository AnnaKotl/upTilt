import { computed, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue';

export function useDemonstration(count: number, interval: number) {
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
    element.addEventListener('pointerenter', hover);
    element.addEventListener('pointerleave', hover);
    observer.observe(element);
    preference();
    visibility();
    motion.addEventListener('change', preference);
    document.addEventListener('visibilitychange', visibility);
    dispose = () => {
      observer.disconnect();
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
