<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Locale } from '../../../lib/i18n';
import { frameTimes } from '../../../lib/study-models';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(0);
const ticks = computed(() => frameTimes(n.value));
const steady = frameTimes(0);
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[0, 25, 10]"
    interpolate
    :title="uk ? 'Шість інтервалів за 100 мс' : 'Six intervals in 100 ms'"
  >
    <svg viewBox="0 0 600 224" aria-hidden="true">
      <g
        v-for="(row, i) in [steady, ticks]"
        :key="i"
        :transform="'translate(68 ' + (45 + i * 88) + ')'"
      >
        <text x="-38" y="7">{{ i ? 'B' : 'A' }}</text>
        <g v-for="(t, j) in row.slice(0, 6)" :key="j">
          <rect
            :x="t * 4.9"
            :width="(row[j + 1] - t) * 4.9 - 3"
            y="-26"
            height="52"
            rx="4"
            :class="i && j === 2 ? 'text-accent' : 'text-muted'"
            fill="var(--panel)"
          />
          <text :x="(t + row[j + 1]) * 2.45" y="7" text-anchor="middle">
            {{ j + 1 }}
          </text>
        </g>
      </g>
      <path class="leader" d="M68 12V183H558V12M313 12V183" />
      <text
        v-for="t in [0, 50, 100]"
        :key="t"
        :x="68 + t * 4.9"
        y="211"
        text-anchor="middle"
      >
        {{ t }} {{ uk ? 'мс' : 'ms' }}
      </text>
    </svg>
    <template #controls
      ><label
        >{{ uk ? 'Додаткова затримка' : 'Extra delay'
        }}<input v-model.number="n" type="range" min="0" max="25" /><output
          class="min-w-14"
          >{{ n }} {{ uk ? 'мс' : 'ms' }}</output
        ></label
      ></template
    >
    <template #caption
      ><b>60 FPS</b> ·
      {{ uk ? 'Кадр 3 у ряду B триває' : 'Frame 3 in row B lasts' }}
      {{ (100 / 6 + n).toFixed(1).replace('.', uk ? ',' : '.') }}
      {{
        uk
          ? 'мс. Зміни затримку й простеж за тривалістю трьох останніх кадрів.'
          : 'ms. Adjust the delay and watch how long the last three frames stay on screen.'
      }}</template
    >
  </StudyFrame>
</template>
