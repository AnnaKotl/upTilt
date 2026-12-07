<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { traces } from '../../lib/book-circuit';

defineProps<{ expanded: boolean }>();
const clocks = ref(traces.map((_, i) => ({ period: 4.5, delay: -i * 0.61 })));
onMounted(() => {
  clocks.value = traces.map(() => {
    const period = 3.6 + Math.random() * 2.3;
    return { period, delay: -Math.random() * period };
  });
});
</script>

<template>
  <svg
    class="pcb-island"
    :data-expanded="expanded"
    viewBox="-158 -104 316 208"
    fill="none"
    aria-hidden="true"
  >
    <g v-for="(trace, i) in traces" :key="trace.d">
      <path
        :d="trace.d"
        class="pcb-route"
        :class="{ 'pcb-faint': trace.faint }"
      />
      <path
        :d="trace.d"
        pathLength="100"
        class="pcb-current"
        :style="{
          '--pulse-period': clocks[i].period + 's',
          '--pulse-delay': clocks[i].delay + 's',
        }"
      />
      <g
        :transform="`translate(${trace.x} ${trace.y})`"
        class="pcb-terminal"
        :class="{ 'pcb-faint': trace.faint }"
      >
        <circle v-if="trace.kind === 'via'" r="2.6" />
        <g v-else-if="trace.kind === 'chip'">
          <rect x="-4" y="-4" width="8" height="8" rx="1" />
          <path
            d="M-2 -4v-2m4 2v-2m-4 10v2m4-2v2M-4 -2h-2m2 4h-2m10-4h2m-2 4h2"
          />
        </g>
        <rect v-else x="-3.5" y="-1.9" width="7" height="3.8" rx=".6" />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.pcb-island {
  pointer-events: none;
  position: absolute;
  top: 50%;
  left: 50%;
  width: clamp(18rem, 36vw, 40rem);
  height: auto;
  max-width: none;
  overflow: visible;
  transform: translate(-50%, -50%);
  color: var(--muted);
  opacity: 0.44;
  transition: opacity 0.35s;
}
.pcb-route,
.pcb-terminal {
  stroke: currentColor;
  stroke-width: 0.65;
  opacity: 0.36;
}
.pcb-terminal {
  fill: var(--surface);
}
.pcb-faint {
  opacity: 0.22;
}
.pcb-current {
  visibility: hidden;
}
:global(
  [data-airborne][data-hero-awake] .hero-shot [data-open='false'] .pcb-current
) {
  visibility: visible;
  animation-play-state: running;
}
.pcb-island[data-expanded='true'] {
  opacity: 0.13;
}
@media (max-width: 840px), (max-height: 379px) {
  .pcb-island {
    width: clamp(10rem, 53vw, 16rem);
  }
}
@media (max-width: 840px) and (orientation: portrait) {
  .pcb-island {
    width: clamp(14rem, 75vw, 20rem);
  }
  .pcb-island[data-expanded='false'] {
    opacity: 0.76;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pcb-current {
    display: none;
  }
}
</style>
