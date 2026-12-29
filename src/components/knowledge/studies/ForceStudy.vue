<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Locale } from '../../../lib/i18n';
import { thrustAt } from '../../../lib/study-models';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const angle = ref(30);
const compensate = ref(false);
const force = computed(() => thrustAt(angle.value, compensate.value));
const x = computed(() => 300 + 125 * force.value.across);
const y = computed(() => 157 - 125 * force.value.up);
const percent = (n: number) => Math.round(n * 100) + '%';
</script>
<template>
  <StudyFrame
    v-model="angle"
    interpolate
    :sequence="[30, 0, 45]"
    :title="uk ? 'Складові тяги' : 'Thrust components'"
  >
    <svg viewBox="0 0 600 310" aria-hidden="true">
      <defs>
        <marker
          id="tip"
          orient="auto"
          refX="5"
          refY="3"
          markerWidth="6"
          markerHeight="6"
        >
          <path d="M0 0 6 3 0 6 1.5 3Z" fill="var(--accent)" stroke="none" />
        </marker>
      </defs>
      <g class="text-muted" opacity=".45" stroke-dasharray="4 6">
        <path d="M75 157H435M300 16V296M166 32H448" />
        <circle cx="300" cy="157" r="125" />
      </g>
      <g
        :transform="'translate(300 157) rotate(' + angle + ')'"
        fill="var(--surface)"
      >
        <path
          d="M-77 -3H77V4H-77Z M-26 4L-17 18H17L26 4M-28 4L-22 -12L-12 -19H12L22 -12L28 4Z"
        />
        <circle cy="-6" r="10" />
        <circle cy="-6" r="6" />
        <g
          v-for="side in [-1, 1]"
          :key="side"
          :transform="'translate(' + side * 72 + ' 0)'"
        >
          <path
            d="M-10 4V-12L-6 -15H6L10 -12V4ZM-36 -18Q-24 -23 0 -19Q24 -23 36 -18Z"
          />
          <path d="M-7 -9H7M-7 -6H7M-4 -16V-21H4V-16" />
        </g>
      </g>
      <path d="M300 157V282m-6 -12 6 12 6 -12" stroke-width="3" />
      <text x="316" y="277">{{ uk ? 'Тяжіння' : 'Weight' }}</text>
      <g class="text-accent" data-trace>
        <path :d="'M300 157V' + y + 'H' + x + 'V157Z'" stroke-dasharray="5 4" />
        <path
          :d="'M300 157L' + x + ' ' + y"
          stroke-width="3.5"
          marker-end="url(#tip)"
        />
        <path :d="'M160 ' + y + 'H300'" opacity=".6" />
        <text x="150" :y="y + 6" text-anchor="end">
          {{ uk ? 'Вгору' : 'Up' }} {{ percent(force.up) }}
        </text>
        <text :x="x + 15" :y="y + 6">{{ uk ? 'Тяга' : 'Thrust' }}</text>
        <text x="445" y="164">
          {{ uk ? 'Убік' : 'Side' }} {{ percent(force.across) }}
        </text>
      </g>
    </svg>
    <template #controls>
      <label
        >{{ uk ? 'Нахил' : 'Tilt'
        }}<input type="range" min="0" max="45" v-model.number="angle" /><output
          class="w-8"
          >{{ angle }}°</output
        ></label
      >
      <label
        ><input type="checkbox" v-model="compensate" />{{
          uk ? 'Компенсувати нахил' : 'Compensate for tilt'
        }}</label
      >
    </template>
    <template #caption>
      <b
        >{{ uk ? 'Тяга' : 'Thrust' }} {{ percent(force.thrust) }}
        {{ uk ? 'від сили тяжіння.' : 'of weight.' }}</b
      >
      {{
        !angle
          ? uk
            ? 'Сили врівноважені. Нахили коптер і стеж за вістрям стрілки.'
            : 'The forces balance. Tilt the quad and watch the arrowhead.'
          : compensate
            ? uk
              ? 'Після збільшення тяги її вертикальна складова знову врівноважує силу тяжіння. Коптер і далі прискорюється вбік.'
              : 'Increasing thrust restores the upward force needed to balance the quad’s weight. The quad still accelerates sideways.'
            : uk
              ? 'Вістря стрілки нижче пунктиру. Якщо знехтувати опором повітря, прискорення спрямоване вбік і вниз.'
              : 'The arrowhead falls below the dashed line. Without air resistance, the quad accelerates sideways and downwards.'
      }}
    </template>
  </StudyFrame>
</template>
