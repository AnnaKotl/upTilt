<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(0);
const aligned = computed(() => n.value === -2);
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[0, -2, -1]"
    :title="uk ? 'Суміщення подій' : 'Aligning two recordings'"
  >
    <svg viewBox="0 0 600 234" aria-hidden="true">
      <path
        v-for="i in 11"
        :key="i"
        :d="'M' + (30 + i * 46) + ' 18v172'"
        class="leader"
      />
      <g
        v-for="i in 2"
        :key="i"
        :transform="'translate(76 ' + (i === 1 ? 85 : 168) + ')'"
      >
        <text x="-45" y="-12">{{ i === 1 ? 'A' : 'B' }}</text>
        <g
          class="moving"
          :style="{
            transform: 'translateX(' + (i === 1 ? 0 : 46 * (n + 2)) + 'px)',
          }"
          :class="i === 1 ? 'text-muted' : 'text-accent'"
        >
          <path
            d="M0 0H128L138 -54L148 0H269L276 -31L283 0H322"
            stroke-width="3"
          />
          <circle cx="138" cy="-54" r="5" fill="currentColor" />
          <circle cx="276" cy="-31" r="5" fill="currentColor" />
        </g>
      </g>
      <text
        v-for="i in 11"
        :key="i"
        :x="30 + i * 46"
        y="218"
        text-anchor="middle"
      >
        {{ i - 1 }}
      </text>
    </svg>
    <template #controls
      ><label
        >{{ uk ? 'Зсув B' : 'B offset'
        }}<input v-model.number="n" type="range" min="-3" max="1" /><output
          class="min-w-14"
          >{{ n }} {{ uk ? 'с' : 's' }}</output
        ></label
      ></template
    >
    <template #caption>{{
      aligned
        ? uk
          ? 'Обидві пари піків збігаються на 3 і 6 с.'
          : 'Both pairs of peaks line up at 3 and 6 seconds.'
        : (uk
            ? 'Перший пік A на 3 с. Пік B на '
            : 'A peaks at 3 s. B peaks at ') +
          (5 + n) +
          (uk
            ? ' с. Зістав їх і перевір менші піки.'
            : ' s. Match them, then check the smaller peaks.')
    }}</template>
  </StudyFrame>
</template>
