<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(0);
const labels = uk
  ? ['З полями', 'Обрізання', 'Розтягування']
  : ['Fit', 'Crop', 'Stretch'];
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[0, 1, 2]"
    :title="uk ? 'Кадр 4:3 на екрані 16:9' : '4:3 picture on a 16:9 screen'"
  >
    <svg viewBox="0 0 600 307" aria-hidden="true">
      <defs>
        <clipPath id="wide">
          <rect x="60" y="18" width="480" height="270" rx="10" />
        </clipPath>
      </defs>
      <rect
        x="60"
        y="18"
        width="480"
        height="270"
        rx="10"
        fill="var(--panel)"
      />
      <g clip-path="url(#wide)">
        <g transform="translate(300 153)">
          <g
            class="moving"
            :style="{
              transform: ['scale(1)', 'scale(1.33333)', 'scale(1.33333,1)'][n],
            }"
          >
            <rect
              x="-180"
              y="-135"
              width="360"
              height="270"
              fill="var(--surface)"
              stroke="var(--muted)"
            />
            <path
              v-for="i in 11"
              :key="i"
              :d="'M' + (30 * i - 180) + ' -135v270'"
              opacity=".13"
            />
            <path
              v-for="i in 8"
              :key="i"
              :d="'M-180 ' + (i * 30 - 135) + 'h360'"
              opacity=".13"
            />
            <circle r="68" class="text-accent" stroke-width="3" />
            <path d="M-18 0H18M0 -18V18" />
            <path
              d="M-164 -93V-119H-135M135 -119H164V-93M-164 93V119H-135M135 119H164V93"
              class="text-accent"
              stroke-width="4"
            />
          </g>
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
    <template #caption>{{
      (uk
        ? [
            'Усі чотири мітки на місці. З боків є поля.',
            'Верхній і нижній краї поза екраном. Коло зберегло форму.',
            'Усі мітки видно, але коло розтягнулося по горизонталі.',
          ]
        : [
            'All four marks are visible, with bars on either side.',
            'The top and bottom are cropped, but the circle stays round.',
            'All four marks are visible, but the circle has stretched into an oval.',
          ])[n]
    }}</template>
  </StudyFrame>
</template>
