<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(0);
const labels = uk
  ? ['Вгору', 'Праворуч', 'Вниз', 'Ліворуч']
  : ['Up', 'Right', 'Down', 'Left'];
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[0, 1, 2, 3, 2, 1]"
    :title="
      uk ? 'Напрямок носа на плані кімнати' : 'Which way is the quad facing?'
    "
  >
    <svg viewBox="0 0 600 306" aria-hidden="true">
      <rect
        x="60"
        y="13"
        width="480"
        height="280"
        rx="8"
        stroke="var(--muted)"
        fill="var(--panel)"
      />
      <path class="leader" d="M300 13V293M60 153H540" />
      <text x="80" y="46" class="text-muted">{{ uk ? 'План' : 'Plan' }}</text>
      <g transform="translate(300 153)">
        <g class="moving" :style="{ transform: 'rotate(' + n * 90 + 'deg)' }">
          <path d="M-47 -47L47 47M47 -47L-47 47" stroke-width="9" />
          <g v-for="i in 4" :key="i" :transform="'rotate(' + i * 90 + ')'">
            <circle cx="46" cy="46" r="25" fill="var(--surface)" />
            <circle cx="46" cy="46" r="7" />
          </g>
          <path d="M-20 35V-21L0 -47L20 -21V35Z" fill="var(--surface)" />
          <path d="M-9 -67L0 -80L9 -67M0 -80V-47" />
          <path
            d="M20 0H119M108 -8L119 0L108 8"
            stroke="var(--accent)"
            stroke-width="4"
          />
          <circle r="6" fill="var(--accent)" stroke="none" />
        </g>
      </g>
    </svg>
    <template #controls
      ><button
        v-for="(label, i) in labels"
        :key="label"
        :aria-pressed="n === i"
        @click="n = i"
      >
        {{ label }}
      </button></template
    >
    <template #caption
      >{{ uk ? 'Ніс' : 'Nose' }} — {{ labels[n].toLowerCase() }}.
      <b>{{ uk ? 'Правий бік коптера' : 'Right side of the quad' }}</b> —
      {{ labels[(n + 1) % 4].toLowerCase() }}.
      {{
        uk
          ? 'Стрілка повертається разом із корпусом.'
          : 'The arrow turns with the body.'
      }}</template
    >
  </StudyFrame>
</template>
