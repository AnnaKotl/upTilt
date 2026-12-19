<script setup lang="ts">
import type { RadioSignal } from '../../lib/radio-signal';
const props = defineProps<{ signal: RadioSignal; running: boolean }>();
const {
  video,
  environment,
  start,
  hill,
  walls,
  direct,
  path,
  waveOrigin,
  arrow,
} = props.signal;
const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/media/equipment/';
</script>
<template>
  <svg
    class="absolute inset-0 h-full w-full"
    viewBox="0 0 760 328"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        :id="'loss-' + environment + video"
        :x1="video ? 1 : 0"
        :x2="video ? 0 : 1"
      >
        <stop stop-color="currentColor" offset="0" />
        <stop
          stop-color="currentColor"
          :offset="walls.length === 2 ? 0.39 : 0.48"
        />
        <stop
          stop-color="currentColor"
          stop-opacity=".58"
          :offset="walls.length === 2 ? 0.47 : 0.56"
        />
        <stop stop-color="currentColor" stop-opacity=".58" offset=".62" />
        <stop
          stop-color="currentColor"
          :stop-opacity="walls.length === 2 ? 0.28 : 0.58"
          offset=".71"
        />
      </linearGradient>
    </defs>
    <g fill="none" stroke="currentColor">
      <g class="fronts" :transform="waveOrigin">
        <path
          v-for="(r, i) in [58, 83, 109, 136, 165]"
          :key="r"
          :d="`M${r * 0.68} ${-r * 0.733} A${r} ${r} 0 0 1 ${r * 0.68} ${r * 0.733}`"
          :opacity="0.95 - i * 0.17"
          :stroke-width="1.8 - i * 0.2"
        />
      </g>
      <g
        class="route"
        :stroke="
          walls.length ? `url(#loss-${environment}${video})` : 'currentColor'
        "
      >
        <path :d="path" opacity=".64" stroke-dasharray="3 6" />
        <path
          class="flow"
          :style="{
            animationDirection: video ? 'reverse' : 'normal',
            animationPlayState: running ? 'running' : 'paused',
          }"
          :d="path"
          stroke-dasharray="7 27"
          stroke-width="2.5"
        />
      </g>
      <path :transform="arrow" d="M-9 -5L0 0 -9 5" stroke-width="2.2" />
      <g class="sight" v-if="hill">
        <path :d="direct" stroke-dasharray="2 5" opacity=".34" />
        <circle cx="419" cy="76" r="3" fill="currentColor" />
      </g>
      <g
        class="barrier"
        v-for="x in walls"
        :key="x"
        :transform="`translate(${x} 0)`"
      >
        <path d="M0 64L14 58 35 70V230L22 238 0 226Z" fill="var(--surface)" />
        <path
          d="M0 64L22 76 35 70V230L22 238V76L0 64V226L22 238"
          fill="currentColor"
          fill-opacity=".18"
        />
        <path
          stroke-opacity=".6"
          stroke-dasharray="2 6"
          stroke-width="2"
          d="M6 73V225M14 78V227M29 81V225"
        />
      </g>
    </g>
    <image
      class="radio-equipment"
      v-if="video"
      :href="base + 'goggles.svg'"
      x="61"
      y="130"
      width="112"
      height="86"
    />
    <image
      class="radio-equipment"
      v-else
      :href="base + 'controller.svg'"
      x="61"
      y="133"
      width="112"
      height="102"
    />
    <image
      class="radio-equipment"
      :href="base + 'quad.svg'"
      x="515"
      y="52"
      width="220"
      height="96"
    />
    <g fill="currentColor">
      <circle :cx="start" cy="144" r="3.5" />
      <circle cx="607" cy="73" r="3.5" />
    </g>
  </svg>
</template>
<style scoped>
.flow {
  animation: radio-flow 2s linear infinite;
}
@keyframes radio-flow {
  to {
    stroke-dashoffset: -34;
  }
}
:global([data-theme='dark'] .radio-equipment) {
  filter: invert(1);
}
</style>
