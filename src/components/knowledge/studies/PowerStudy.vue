<script setup lang="ts">
import { ref, computed } from 'vue';
import type { Locale } from '../../../lib/i18n';
import { nominalPack } from '../../../lib/study-models';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const count = ref(2);
const pack = computed(() => nominalPack(count.value));
const number = (n: number) =>
  n.toLocaleString(uk ? 'uk-UA' : 'en-US', { maximumFractionDigits: 2 });
const volt = uk ? 'В' : 'V';
</script>
<template>
  <StudyFrame
    v-model="count"
    :sequence="[2, 3, 2, 1]"
    :title="uk ? 'Маркування акумулятора' : 'Reading a pack label'"
  >
    <svg viewBox="0 0 600 267" aria-hidden="true">
      <g
        v-for="n in 3"
        :key="n"
        class="moving"
        :style="{
          transform:
            'translate(' + (300 + 162 * (n - (count + 1) / 2)) + 'px,83px)',
          opacity: n <= count ? 1 : 0,
        }"
      >
        <rect
          x="-64"
          y="-44"
          width="128"
          height="88"
          rx="5"
          fill="var(--panel)"
        />
        <rect
          x="-57"
          y="-37"
          width="114"
          height="74"
          rx="4"
          class="text-muted"
        />
        <path
          v-for="k in 10"
          :key="k"
          :d="'M' + (k * 10 - 56) + ' 26l5 -5'"
          opacity=".5"
        />
        <path d="M-64 -12h-6v24h6M64 -12h6v24h-6M-54 0h10M44 0h10M49 -5v10" />
        <path
          v-if="n < count"
          d="M70 0h22"
          class="text-accent"
          stroke-width="3"
        />
        <text text-anchor="middle" y="6">{{ number(3.7) }} {{ volt }}</text>
      </g>
      <g class="text-accent" data-trace>
        <path
          class="leader"
          :d="
            'M' +
            (300 - count * 81 + 10) +
            ' 142v13H' +
            (300 + count * 81 - 10) +
            'v-13M300 155v17'
          "
        />
        <rect
          x="40"
          y="177"
          width="520"
          height="78"
          rx="6"
          fill="var(--panel)"
        />
        <text x="87" y="226" style="font-size: 30px">{{ count }}S</text>
        <text x="171" y="224" style="font-size: 24px">
          {{ number(pack.volts) }} {{ volt }}
        </text>
        <text x="293" y="224" style="font-size: 22px">
          {{ pack.capacity + ' mAh' }}
        </text>
        <text x="435" y="224" style="font-size: 22px">
          {{ number(pack.energy) + ' Wh' }}
        </text>
      </g>
    </svg>
    <template #controls>
      <button
        v-for="n in 3"
        :key="n"
        class="min-w-14"
        :aria-pressed="n === count"
        @click="count = n"
      >
        {{ n + 'S' }}
      </button>
    </template>
    <template #caption>
      <b
        >{{ count }} × {{ number(3.7) }} {{ volt }} = {{ number(pack.volts) }}
        {{ volt }}.</b
      >
      {{
        uk
          ? 'Для однакових комірок у послідовному ланцюжку зростають напруга й запас енергії. Ємність лишається 500 mAh. Тут показані номінальні значення.'
          : 'With identical cells in series, voltage and energy increase together. Capacity stays at 500 mAh. These are nominal values.'
      }}
    </template>
  </StudyFrame>
</template>
