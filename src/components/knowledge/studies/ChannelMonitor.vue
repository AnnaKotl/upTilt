<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const n = ref(58);
const reversed = ref(false);
const output = computed(() => (reversed.value ? -n.value : n.value));
</script>
<template>
  <StudyFrame
    v-model="n"
    :sequence="[58, -75, 0, 85]"
    interpolate
    :title="uk ? 'Мікс і вихід каналу' : 'Channel mix and output'"
  >
    <svg viewBox="0 0 600 234" aria-hidden="true">
      <rect
        x="20"
        y="8"
        width="560"
        height="212"
        rx="18"
        fill="var(--panel)"
        stroke="var(--line)"
      />
      <text x="46" y="43">CH 1</text>
      <text x="553" y="43" text-anchor="end" class="text-muted">EdgeTX</text>
      <g
        v-for="(v, i) in [output, n]"
        :key="i"
        :transform="'translate(0 ' + (88 + i * 62) + ')'"
      >
        <text x="46" y="6">{{ i ? 'Mix' : 'Output' }}</text>
        <rect
          x="144"
          y="-15"
          width="328"
          height="30"
          rx="4"
          stroke="var(--muted)"
          fill="var(--surface)"
        />
        <rect
          :x="308 + Math.min(0, v) * 1.6"
          y="-11"
          :width="Math.abs(v) * 1.6"
          height="22"
          :fill="i ? 'var(--muted)' : 'var(--accent)'"
          stroke="none"
        />
        <path d="M308 -21V21" />
        <text x="554" y="6" text-anchor="end">
          {{ v > 0 ? '+' : '' }}{{ v }}%
        </text>
      </g>
      <g text-anchor="middle" class="text-muted">
        <text x="144" y="203">−100</text>
        <text x="308" y="203">0</text>
        <text x="472" y="203">100</text>
      </g>
    </svg>
    <template #controls
      ><label
        >{{ uk ? 'Стік' : 'Stick'
        }}<input v-model.number="n" type="range" min="-100" max="100" /><output
          class="min-w-14"
          >{{ n }}%</output
        ></label
      ><label
        ><input type="checkbox" v-model="reversed" />{{
          uk ? 'Інверсія виходу' : 'Reverse output'
        }}</label
      ></template
    >
    <template #caption>{{
      !n
        ? uk
          ? 'У центрі обидва значення дорівнюють нулю. Відхили стік, щоб побачити різницю.'
          : 'Both bars read zero at centre. Move the stick to see the difference.'
        : reversed
          ? uk
            ? 'Вихідна смуга змінила бік, але її довжина залишилася тією самою.'
            : 'The output bar switches sides but stays the same length.'
          : uk
            ? 'Обидві смуги повторюють стік. Увімкни інверсію і стеж за верхньою.'
            : 'Both bars follow the stick. Reverse the output and watch the top bar.'
    }}</template>
  </StudyFrame>
</template>
