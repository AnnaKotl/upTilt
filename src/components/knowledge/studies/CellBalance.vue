<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(0);
const volts = (v: number) =>
  (v / 100).toFixed(2).replace('.', uk ? ',' : '.') + (uk ? ' В' : ' V');
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[0, 20, 5, 12]"
    interpolate
    :title="uk ? 'Напруга двох комірок' : 'Two cells, one pack voltage'"
  >
    <svg viewBox="0 0 600 240" aria-hidden="true">
      <g
        v-for="(v, i) in [380 + n, 380 - n]"
        :key="i"
        :transform="'translate(' + (126 + i * 190) + ' 40)'"
      >
        <path d="M59 0V-12H99V0" fill="var(--panel)" />
        <rect width="158" height="142" rx="14" fill="var(--panel)" />
        <text x="79" y="35" text-anchor="middle" class="text-muted">
          {{ uk ? 'Комірка' : 'Cell' }} {{ i + 1 }}
        </text>
        <text x="79" y="84" text-anchor="middle" style="font-size: 28px">
          {{ volts(v) }}
        </text>
        <path d="M18 114H140" stroke="var(--muted)" />
        <path d="M79 106V122" />
        <circle
          :cx="79 + (v - 380) * 2.8"
          cy="114"
          r="6"
          fill="var(--accent)"
          stroke="var(--surface)"
        />
      </g>
      <path class="leader" d="M205 193V210H395V193" />
      <rect
        x="247"
        y="190"
        width="106"
        height="40"
        rx="7"
        stroke="var(--accent)"
        fill="var(--surface)"
      />
      <text x="300" y="217" text-anchor="middle" class="text-accent">
        {{ volts(760) }}
      </text>
    </svg>
    <template #controls
      ><label
        >Δ V<input v-model.number="n" type="range" min="0" max="20" /><output>{{
          volts(2 * n)
        }}</output></label
      ></template
    >
    <template #caption
      >{{ uk ? 'Середня напруга —' : 'The average is' }} {{ volts(380) }}.
      {{ uk ? 'Нижча напруга —' : 'The lower reading is' }}
      <b>{{ volts(380 - n) }}</b>.
      {{
        uk
          ? 'Мітки показують відхилення від середнього.'
          : 'The dots show how far each cell voltage is from the average.'
      }}</template
    >
  </StudyFrame>
</template>
