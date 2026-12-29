<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(1);
const labels = uk
  ? ['2 лопаті', '3 лопаті', '4 лопаті']
  : ['2 blades', '3 blades', '4 blades'];
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[1, 2, 0]"
    :title="uk ? 'Коло обертання' : 'Propeller diameter'"
  >
    <svg viewBox="0 0 600 325" aria-hidden="true">
      <circle cx="300" cy="145" r="132" class="leader" />
      <g transform="translate(300 145)">
        <g
          v-for="i in 4"
          :key="i"
          class="moving"
          :style="{
            transform: 'rotate(' + ((i - 1) * 360) / (n + 2) + 'deg)',
            opacity: i <= n + 2 ? 1 : 0,
          }"
        >
          <path
            d="M0 -10 Q75 -39 127 -12 Q140 9 116 15 Q63 16 0 9Z"
            fill="var(--panel)"
          />
        </g>
        <circle r="16" fill="var(--surface)" />
        <circle r="5" fill="currentColor" />
        <path d="M0 0H132" class="text-accent" stroke-width="3" />
        <text x="55" y="-38" class="text-accent">
          15 {{ uk ? 'мм' : 'mm' }}
        </text>
      </g>
      <path class="leader" d="M168 145V307M432 145V307" />
      <path d="M168 287v20M432 287v20M168 297H248M352 297H432" />
      <text x="300" y="304" text-anchor="middle">
        Ø 30 {{ uk ? 'мм' : 'mm' }}
      </text>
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
      uk
        ? 'Зміни кількість лопатей і простеж, чи виходять їхні кінчики за пунктир. Радіус залишається 15 мм.'
        : 'Change the blade count. Do the tips extend past the dotted circle? The radius stays at 15 mm.'
    }}</template>
  </StudyFrame>
</template>
