<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(50);
const input = ref(60);
const result = computed(() => Math.round((input.value * n.value) / 100));
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[50, 100, 0, -50, -100]"
    interpolate
    :title="uk ? 'Вага одного міксу' : 'One mix weight'"
  >
    <svg viewBox="0 0 600 227" aria-hidden="true">
      <path class="leader" d="M150 100H450" />
      <g
        v-for="(v, i) in [input, n, result]"
        :key="i"
        :transform="'translate(' + (108 + 192 * i) + ' 100)'"
      >
        <circle r="70" fill="var(--panel)" stroke="var(--line)" />
        <path
          d="M-54 0A54 54 0 0 1 54 0"
          stroke="var(--muted)"
          stroke-width="3"
        />
        <g :transform="'rotate(' + v * 0.9 + ')'">
          <path d="M0 0V-49" class="text-accent" stroke-width="4" />
          <circle r="5" fill="var(--accent)" />
        </g>
        <text y="36" text-anchor="middle">{{ v }}%</text>
        <text y="107" text-anchor="middle">
          {{ ['Input', 'Weight', 'Mix'][i] }}
        </text>
      </g>
      <text x="204" y="107" text-anchor="middle">×</text>
      <text x="396" y="107" text-anchor="middle">=</text>
    </svg>
    <template #controls
      ><label
        >Input<input
          type="range"
          min="-100"
          max="100"
          v-model.number="input"
        /><output>{{ input }}%</output></label
      ><label
        >{{ uk ? 'Вага' : 'Weight'
        }}<input v-model.number="n" type="range" min="-100" max="100" /><output
          class="min-w-14"
          >{{ n }}%</output
        ></label
      ></template
    >
    <template #caption
      ><b>{{ input }}% × {{ n }}% ≈ {{ result }}%</b>.
      {{
        uk
          ? 'Від’ємна вага змінює знак, нульова прибирає внесок цього входу.'
          : 'Negative weight reverses the sign. Zero weight removes this input’s contribution.'
      }}</template
    >
  </StudyFrame>
</template>
