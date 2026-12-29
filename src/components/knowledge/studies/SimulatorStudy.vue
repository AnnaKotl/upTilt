<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import { rollAt } from '../../../lib/study-models';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const time = ref(80);
const roll = computed(() => rollAt(time.value));
</script>
<template>
  <StudyFrame
    v-model="time"
    interpolate
    :sequence="[80, 0, 25, 45, 60]"
    :title="uk ? 'Крен у двох режимах' : 'Roll in two modes'"
  >
    <svg viewBox="0 0 600 262" aria-hidden="true">
      <defs>
        <clipPath id="window">
          <rect x="-120" y="-82" width="240" height="164" rx="12" />
        </clipPath>
        <g id="course">
          <path d="M-160 0H160V165H-160Z" fill="currentColor" opacity=".07" />
          <path
            d="M-155 -4 -117 -23 -87 -9 -55 -32 -40 -29 -13 -15 23 -38 43 -21 65 -30 155 -5"
            class="text-muted"
            opacity=".5"
          />
          <path d="M-160 0H160" stroke-dasharray="5 6" class="text-accent" />
          <path
            v-for="n in 7"
            :key="n"
            :d="'M0 0L' + (n - 4) * 90 + ' 110M-165 ' + n * n * 3 + 'h330'"
            opacity=".22"
          />
          <g class="text-accent" stroke-width="2.2">
            <path
              d="M-43 39V-32L-32 -43H32L43 -32V39H36V-29L29 -36H-29L-36 -29V39Z"
              fill="var(--panel)"
            />
            <path d="M-43 -19H-36M36 -19H43M-43 19H-36M36 19H43" />
          </g>
        </g>
      </defs>
      <g
        v-for="(a, i) in [roll.level, roll.acro]"
        :key="i"
        :transform="'translate(' + (135 + 330 * i) + ' 142)'"
      >
        <text text-anchor="middle" y="-103">
          {{ i ? 'Acro' : uk ? 'Самовирівнювання' : 'Self-levelling' }}
        </text>
        <g clip-path="url(#window)">
          <use href="#course" :style="{ transform: 'rotate(' + -a + 'deg)' }" />
        </g>
        <rect
          x="-120"
          y="-82"
          width="240"
          height="164"
          rx="12"
          class="text-muted"
        />
        <path d="M-25 0H-8L0 5L8 0H25" stroke-width="3" />
        <text text-anchor="middle" y="109">{{ Math.round(a) }}°</text>
      </g>
      <g transform="translate(300 142)">
        <rect
          x="-32"
          y="-32"
          width="64"
          height="64"
          rx="8"
          class="text-muted"
        />
        <path d="M-28 0H28M0 -28V28" opacity=".45" />
        <circle
          class="text-accent"
          :style="{ transform: 'translateX(' + roll.stick * 21 + 'px)' }"
          r="7"
          fill="currentColor"
        />
      </g>
    </svg>
    <template #controls>
      <label
        >{{ uk ? 'Початок' : 'Start'
        }}<input
          v-model.number="time"
          type="range"
          min="0"
          max="100"
          :aria-label="uk ? 'Момент вправи' : 'Exercise timeline'"
        />{{ uk ? 'Стік у центрі' : 'Stick centred' }}</label
      >
    </template>
    <template #caption>
      <b>{{ uk ? 'Один рух, два горизонти.' : 'One input, two horizons.' }}</b>
      {{
        time >= 60
          ? uk
            ? 'Стік уже в центрі. Ліворуч модель вирівнялась, а в Acro обертання припинилося і крен залишився.'
            : 'The stick is back at centre. On the left, the quad has levelled out. In Acro, it has stopped rolling but is still banked.'
          : time === 0
            ? uk
              ? 'Посунь час уперед. Між кадрами видно положення стіка крену.'
              : 'Move the slider forwards. Watch the stick indicator between the two views.'
            : uk
              ? 'Ліворуч стік задає кут, праворуч — швидкість обертання. Що довше тримаєш стік в Acro, то більший кут крену.'
              : 'On the left, stick position sets the bank angle. In Acro, it sets the roll rate. The longer you hold the stick over, the further the quad rolls.'
      }}
    </template>
  </StudyFrame>
</template>
