<script setup lang="ts">
import { onMounted, ref } from 'vue';
const traces = [
  { d: 'M-7 -20V-44L-29 -66H-73', x: -76, y: -66, kind: 'via' },
  { d: 'M-19 -15H-42L-64 -37H-96', x: -99, y: -37, kind: 'pad' },
  { d: 'M6 -21V-52L23 -69V-87', x: 23, y: -90, kind: 'via', faint: true },
  { d: 'M21 -13H47L66 -32H100', x: 103, y: -32, kind: 'chip', faint: true },
  { d: 'M22 1H49L66 18H113', x: 116, y: 18, kind: 'via' },
  { d: 'M21 10H41L67 36V53', x: 67, y: 56, kind: 'pad' },
  { d: 'M5 21V46L27 68H58', x: 61, y: 68, kind: 'via', faint: true },
  { d: 'M-21 12H-46L-65 31H-106', x: -109, y: 31, kind: 'chip', faint: true },
  { d: 'M-11 22V45L-30 64H-67', x: -70, y: 64, kind: 'via' },
];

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
    class="pcb-idle"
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
.pcb-idle {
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
  [data-airborne][data-hero-awake] .pcb-idle[data-expanded='false'] .pcb-current
) {
  visibility: visible;
  animation-play-state: running;
}
.pcb-idle[data-expanded='true'] {
  opacity: 0;
}
@media (max-width: 840px), (max-height: 379px) {
  .pcb-idle {
    width: clamp(10rem, 53vw, 16rem);
  }
}
@media (max-width: 840px) and (orientation: portrait) {
  .pcb-idle {
    width: clamp(14rem, 75vw, 20rem);
  }
  .pcb-idle[data-expanded='false'] {
    opacity: 0.76;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pcb-idle {
    transition: none;
  }
  .pcb-current {
    display: none;
  }
}
</style>
