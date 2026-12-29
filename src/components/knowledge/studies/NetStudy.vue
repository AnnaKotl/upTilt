<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(0);
const labels = uk ? ['Перехрестя', 'Вузол'] : ['Crossing', 'Junction'];
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[0, 1]"
    :title="uk ? 'Зв’язки на схемі' : 'Schematic connections'"
  >
    <svg viewBox="0 0 600 260" aria-hidden="true">
      <g
        v-for="(x, i) in [150, 450]"
        :key="i"
        :transform="'translate(' + x + ' 130)'"
      >
        <rect
          x="-132"
          y="-116"
          width="264"
          height="232"
          rx="10"
          :fill="i ? 'var(--panel)' : 'var(--surface)'"
          stroke="var(--line)"
        />
        <g
          :stroke-width="i ? 11 : 3"
          class="stroke-change"
          :stroke="n ? 'var(--accent)' : 'var(--muted)'"
        >
          <path v-if="!i" d="M0 -70V70" />
          <path
            v-else
            d="M0 -70V-21L0 21V70"
            :stroke-dasharray="n ? 'none' : '6 10'"
          />
        </g>
        <path d="M-86 0H86" class="text-accent" :stroke-width="i ? 11 : 3" />
        <circle
          r="8"
          class="text-accent stroke-change"
          fill="currentColor"
          :opacity="n"
        />
        <g
          v-for="([a, b], j) in [
            [-86, 0],
            [0, -70],
            [86, 0],
            [0, 70],
          ]"
          :key="j"
          class="stroke-change"
          :class="n || j % 2 === 0 ? 'text-accent' : 'text-muted'"
        >
          <circle
            :cx="a"
            :cy="b"
            r="10"
            fill="var(--surface)"
            stroke-width="3"
          />
          <text :x="a * 1.32" :y="b * 1.39 + 6" text-anchor="middle">
            {{ 'ABCD'[j] }}
          </text>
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
      ><b>{{ n ? 'A + B + C + D' : 'A + C / B + D' }}</b> ·
      {{
        n
          ? uk
            ? 'Крапка на схемі ліворуч позначає з’єднання всіх чотирьох контактів. На платі праворуч їх сполучають мідні доріжки.'
            : 'The dot on the left marks a junction between all four terminals. On the right, copper traces connect the four pads.'
          : uk
            ? 'На схемі немає вузла. Праворуч пунктир показує доріжку на іншому шарі плати.'
            : 'There is no junction. On the right, the dashed trace runs on another layer.'
      }}</template
    >
  </StudyFrame>
</template>
