<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const layer = ref(1);
const names = uk
  ? ['Камера', 'Кадр з OSD', 'Лише OSD']
  : ['Camera', 'Video with OSD', 'OSD only'];
const notes = uk
  ? [
      'Камера бачить ворота й дерева. Знайди межу неба та землі, а тоді додай показники.',
      'Показники накладені на відео. Ліворуч унизу — напруга, праворуч — витрачений заряд. Центр кадру залишається вільним для воріт.',
      'Без фону легше роздивитися показники. У цьому прикладі час, напругу й оцінку витраченого заряду передає бортова система.',
    ]
  : [
      'The camera captures the gate and trees. Find the horizon before adding the readings.',
      'The overlay shows voltage at the bottom left and charge used at the bottom right. The gate stays visible in the centre.',
      'With the video hidden, you can see just the overlay. In this example, the onboard system provides the time, voltage and estimated charge used.',
    ];
</script>
<template>
  <StudyFrame
    v-model="layer"
    :sequence="[1, 2, 1, 0]"
    :title="uk ? 'Шари зображення' : 'Video and OSD layers'"
  >
    <svg viewBox="0 0 600 316" aria-hidden="true">
      <defs>
        <clipPath id="screen">
          <path
            id="lens"
            d="M90 14H510Q580 14 588 86V213Q580 302 514 302H86Q12 302 12 218V95Q12 14 90 14Z"
          />
        </clipPath>
        <g id="tree">
          <path
            d="M0 0V-92M-30 -30 0 -93 30 -30 17 -33 38 -8 -38 -8 -20 -33Z"
            fill="var(--panel)"
          />
          <path d="M-21 -25 0 -42 22 -25M-13 -49 0 -61 13 -49" />
        </g>
      </defs>
      <g clip-path="url(#screen)" fill="var(--panel)">
        <rect width="600" height="316" stroke="none" />
        <g :opacity="layer === 2 ? 0 : 1" class="stroke-change text-muted">
          <path
            d="M0 116 80 56 162 108 259 65 324 115 431 52 550 110 600 100V167H0Z"
            fill="currentColor"
            opacity=".13"
          />
          <path
            d="M0 96 62 83 123 111 196 91 306 130 409 90 463 104 555 77 600 102V164H0Z"
          />
          <path
            d="M0 150Q165 133 300 154T600 142V320H0Z"
            fill="var(--surface)"
          />
          <path
            d="M175 316 322 150 433 316M0 232 322 150 600 212M0 183 322 150 600 175"
            opacity=".45"
          />
          <g
            v-for="(p, i) in [
              [35, 183, 1.25],
              [108, 156, 0.78],
              [155, 163, 1],
              [190, 170, 0.55],
              [431, 158, 0.45],
              [474, 180, 1],
              [540, 162, 1.35],
              [585, 188, 0.9],
            ]"
            :key="i"
            :transform="
              'translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')'
            "
          >
            <use href="#tree" />
          </g>
          <g class="text-ink">
            <path
              d="M214 221 235 96 376 107 381 208H368L364 120 247 110 229 221Z"
              stroke-width="2"
            />
            <path
              v-for="k in 6"
              :key="k"
              :d="
                'M' +
                (235 - k * 3) +
                ' ' +
                (110 + k * 18) +
                'l12 2M367 ' +
                (126 + k * 14) +
                'l10 1'
              "
            />
            <path d="M213 221 307 240 380 208 466 221" opacity=".4" />
          </g>
        </g>
        <g class="text-accent stroke-change" :opacity="layer === 0 ? 0 : 1">
          <path d="M284 158H294L300 162 306 158H316" stroke-width="2.5" />
          <g style="font-variant-numeric: tabular-nums">
            <text x="67" y="55" style="font-size: 23px">01:24</text>
            <text x="67" y="271" style="font-size: 23px">3.78 V</text>
            <text x="535" y="271" style="font-size: 23px" text-anchor="end">
              {{ '162 mAh' }}
            </text>
          </g>
        </g>
      </g>
      <use href="#lens" class="text-muted" />
    </svg>
    <template #controls
      ><button
        v-for="(name, i) in names"
        :key="i"
        :aria-pressed="i === layer"
        @click="layer = i"
      >
        {{ name }}
      </button></template
    >
    <template #caption>{{ notes[layer] }}</template>
  </StudyFrame>
</template>
