<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(0);
function wave(offset: number, combine = false) {
  return Array.from({ length: 241 }, (_, x) => {
    const a = (x * Math.PI) / 60;
    return (
      (x ? 'L' : 'M') +
      (x * 2 + 80) +
      ' ' +
      (
        -28 *
        (Math.sin(a + (offset * Math.PI) / 180) + (combine ? Math.sin(a) : 0))
      ).toFixed(2)
    );
  }).join(' ');
}
const second = computed(() => wave(n.value));
const sum = computed(() => wave(n.value, true));
const first = wave(0);
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[0, 90, 180, 90]"
    interpolate
    :title="uk ? 'Сума двох коливань' : 'Sum of two waves'"
  >
    <svg viewBox="0 0 600 302" aria-hidden="true">
      <path
        class="leader"
        d="M80 14V289M200 14V289M320 14V289M440 14V289M560 14V289"
      />
      <g
        v-for="(d, i) in [first, second, sum]"
        :key="i"
        :transform="'translate(0 ' + [48, 130, 233][i] + ')'"
      >
        <text x="37" y="7" text-anchor="middle">
          {{ ['A', 'B', 'A+B'][i] }}
        </text>
        <path d="M80 0H560" stroke="var(--muted)" opacity=".55" />
        <path
          :d="d"
          :stroke="i === 2 ? 'var(--accent)' : 'currentColor'"
          :stroke-width="i === 2 ? 3 : 2"
        />
        <circle
          cx="140"
          :cy="
            i === 0
              ? -28
              : -28 * (Math.cos((n * Math.PI) / 180) + (i === 2 ? 1 : 0))
          "
          r="5"
          fill="var(--surface)"
        />
      </g>
    </svg>
    <template #controls
      ><label
        >{{ uk ? 'Зсув фази' : 'Phase shift'
        }}<input v-model.number="n" type="range" min="0" max="180" /><output
          class="min-w-14"
          >{{ n }}°</output
        ></label
      ></template
    >
    <template #caption
      >{{ uk ? 'Амплітуда суми' : 'Combined amplitude' }}
      <b
        >{{
          (2 * Math.cos((n * Math.PI) / 360))
            .toFixed(2)
            .replace('.', uk ? ',' : '.')
        }}
        × A</b
      >.
      {{
        uk
          ? 'Три точки показують значення хвиль та їхньої суми в ту саму мить. Порівняй 0° і 180°.'
          : 'The dots show both waves and their sum at the same instant. Compare 0° and 180°.'
      }}</template
    >
  </StudyFrame>
</template>
