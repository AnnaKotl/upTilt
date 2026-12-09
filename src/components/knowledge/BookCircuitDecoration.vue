<script setup lang="ts">
import { board, type circuitPorts } from '../../lib/book-circuit';
defineProps<{ expanded: boolean; branches: ReturnType<typeof circuitPorts> }>();
</script>

<template>
  <svg
    class="pcb-island"
    :data-expanded="expanded"
    :viewBox="`0 0 ${board.width} ${board.height}`"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
  >
    <g v-for="(trace, i) in branches" :key="trace.topic.id">
      <path :d="trace.rail" class="pcb-rail" />
      <path :d="trace.path" class="pcb-route" />
      <path
        :d="trace.path"
        pathLength="100"
        class="pcb-current"
        :style="{
          '--pulse-period': 4 + (i % 4) * 0.45 + 's',
          '--pulse-delay': -i * 0.67 + 's',
        }"
      />
      <g :transform="`translate(${trace.x} ${trace.y})`" class="pcb-terminal">
        <circle v-if="trace.terminal === 'via'" r="2.6" />
        <g v-else-if="trace.terminal === 'chip'">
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
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  color: var(--muted);
  opacity: 0.42;
  transform: scale(0.88);
  transition:
    transform 0.32s ease,
    color var(--ui-motion),
    opacity var(--ui-motion);
}
.pcb-island[data-expanded='true'] {
  color: var(--accent);
  opacity: 0.84;
  transform: none;
}
.pcb-route,
.pcb-terminal {
  stroke: currentColor;
  stroke-width: 0.8;
  opacity: 0.66;
}
.pcb-rail {
  stroke: currentColor;
  stroke-width: 0.43;
  opacity: 0.38;
}
.pcb-terminal {
  fill: var(--surface);
}
.pcb-current {
  visibility: hidden;
  stroke-width: 0.85;
}
:global([data-airborne][data-hero-awake] .pcb-island .pcb-current) {
  visibility: visible;
  animation-play-state: running;
}
.pcb-island[data-expanded='true'] .pcb-current {
  animation-duration: 2.7s;
}
@media (max-width: 840px), (max-height: 379px) {
  /* In the list layout the chip starts the first row at the leading edge. */
  .pcb-island {
    inset: 1.7rem auto auto 1.7rem;
    width: clamp(10rem, 53vw, 16rem);
    height: auto;
    transform: translate(-50%, -50%) scale(0.88);
  }
  .pcb-island[data-expanded='true'] {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.88);
  }
}
@media (max-width: 840px) and (orientation: portrait) {
  .pcb-island {
    inset: 12% auto auto 11%;
    width: 78%;
    height: 76%;
    transform: scale(0.9);
  }
  .pcb-island[data-expanded='true'] {
    opacity: 0.8;
    transform: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pcb-current {
    display: none;
  }
  .pcb-island {
    transition: none;
  }
}
</style>
