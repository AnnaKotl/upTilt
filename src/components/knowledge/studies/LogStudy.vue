<script setup lang="ts">
import { computed, ref } from 'vue';
import { samples, sampleAt } from '../../../lib/study-models';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const time = ref(9);
const x = (s: number) => 50 + 24 * s;
const y = (pct: number, row: number) => 75 + row * 129 - pct * 0.57;
const traces = [false, true].map((gap) =>
  samples.map((_, s) => sampleAt(s, gap)),
);
const cursor = computed(() => x(time.value));
function scrub(event: PointerEvent) {
  const graph = event.currentTarget as SVGSVGElement;
  if (event.type === 'pointerdown') graph.setPointerCapture(event.pointerId);
  if (!graph.hasPointerCapture(event.pointerId)) return;
  const bounds = graph.getBoundingClientRect();
  const px = ((event.clientX - bounds.left) * 600) / bounds.width;
  time.value = Math.min(
    samples.length - 1,
    Math.max(0, Math.round((px - x(0)) / (x(1) - x(0)))),
  );
}
</script>
<template>
  <StudyFrame
    v-model="time"
    interpolate
    :sequence="[9, 6, 11, 16]"
    :title="uk ? 'Два навчальні журнали' : 'Two sample logs'"
  >
    <svg
      class="cursor-ew-resize touch-pan-y"
      data-drag
      @pointerdown="scrub"
      @pointermove="scrub"
      viewBox="0 0 600 298"
      aria-hidden="true"
    >
      <rect
        x="230"
        y="13"
        width="72"
        height="252"
        class="text-accent"
        fill="currentColor"
        opacity=".08"
      />
      <g v-for="s in [0, 4, 8, 10, 12, 16, 20]" :key="s">
        <path
          :d="'M' + x(s) + ' 14v250'"
          opacity=".18"
          stroke-dasharray="2 4"
        />
        <text :x="x(s)" y="289" text-anchor="middle">{{ s }}</text>
      </g>
      <text x="559" y="289">{{ uk ? 'с' : 's' }}</text>
      <g v-for="(trace, i) in traces" :key="i">
        <text x="14" :y="y(0, i) + 6">{{ i ? 'B' : 'A' }}</text>
        <path :d="'M50 ' + y(0, i) + 'H530'" opacity=".45" />
        <g class="text-accent" data-trace>
          <template v-for="(v, s) in trace" :key="s">
            <g v-if="v !== null">
              <line
                v-if="trace[s - 1] != null"
                :x1="x(s - 1)"
                :y1="y(trace[s - 1]!, i)"
                :x2="x(s)"
                :y2="y(v, i)"
                stroke-width="2.5"
              />
              <circle
                :cx="x(s)"
                :cy="y(v, i)"
                :r="s === time ? 6 : 3"
                fill="var(--surface)"
                stroke-width="2"
              />
            </g>
          </template>
        </g>
        <text x="598" :y="y(0, i) + 6" text-anchor="end">
          {{ trace[time] === null ? '—' : trace[time] + '%' }}
        </text>
      </g>
      <path
        :d="'M' + cursor + ' 10v254'"
        stroke-dasharray="7 4"
        stroke-width="2"
      />
    </svg>
    <template #controls
      ><label
        >{{ uk ? 'Час' : 'Time'
        }}<input v-model.number="time" type="range" min="0" max="20" /><output
          class="w-10"
          >{{ time }} {{ uk ? 'с' : 's' }}</output
        ></label
      ></template
    >
    <template #caption>
      <b>{{ uk ? 'Положення стіка по осі крену.' : 'Roll stick position.' }}</b>
      {{
        traces[1][time] === null
          ? uk
            ? 'У записі A зафіксовано нуль, у B вимірювання немає. Якщо з’єднати сусідні точки лінією, пропуск стане непомітним.'
            : 'Log A shows a reading of zero. Log B has no reading at all. Drawing a line between the neighbouring samples would hide the gap.'
          : uk
            ? 'У цей момент значення збігаються. Знайди три секунди, для яких порівняння неможливе.'
            : 'Both readings match here. Find the three times when a reading is missing.'
      }}
    </template>
  </StudyFrame>
</template>
