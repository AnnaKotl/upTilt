<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const angle = ref(20);
const connected = ref(true);
const cable = computed(
  () =>
    'M' +
    (115 - 69 * Math.sin((angle.value * Math.PI) / 180)) +
    ' ' +
    (127 + 69 * Math.cos((angle.value * Math.PI) / 180)) +
    ' Q100 230 140 230H261Q273 230 273 218V139Q273 127 285 127H310',
);
</script>
<template>
  <StudyFrame
    v-model="angle"
    interpolate
    :sequence="[20, -25, 0]"
    :title="
      uk ? 'Плата і Betaflight App' : 'Flight controller and Betaflight App'
    "
  >
    <svg viewBox="0 0 600 284" aria-hidden="true">
      <g class="text-muted">
        <path :d="cable" stroke-width="6" />
        <path
          :d="cable"
          class="stroke-change text-accent"
          :opacity="connected ? 1 : 0"
          stroke-dasharray="4 6"
          stroke-width="3"
        />
        <text x="211" y="211">USB</text>
      </g>
      <g transform="translate(115 127)">
        <g :transform="'rotate(' + angle + ')'">
          <path
            d="M-72 -57 -57 -72H57L72 -57V57L57 72H-57L-72 57Z"
            fill="var(--panel)"
          />
          <g v-for="n in 4" :key="n" :transform="'rotate(' + 90 * n + ')'">
            <circle cx="-53" cy="-53" r="9" />
            <circle cx="-53" cy="-53" r="6" fill="var(--surface)" />
            <rect
              v-for="k in 6"
              :key="k"
              :x="k * 12 - 46"
              y="-66"
              width="8"
              height="10"
              class="text-muted"
            />
            <path d="M-46 -18H-37L-30 -25H-19M-39 -31V-39H-9" opacity=".55" />
            <path
              v-for="k in 6"
              :key="'p' + k"
              :d="'M' + (k * 5 - 18) + ' 22v6'"
            />
          </g>
          <rect
            x="-22"
            y="-22"
            width="44"
            height="44"
            class="text-accent"
            stroke-width="2"
          />
          <text class="text-accent" text-anchor="middle" y="6">FC</text>
          <path
            d="M-8 -34 0 -47 8 -34M0 -47V-32"
            class="text-accent"
            stroke-width="3"
          />
          <rect x="-18" y="54" width="36" height="23" fill="var(--surface)" />
        </g>
      </g>
      <rect
        x="310"
        y="33"
        width="280"
        height="186"
        rx="9"
        fill="var(--panel)"
      />
      <path d="M310 63H590M424 219V232H476V219M404 233H496" />
      <text x="325" y="55">Setup</text>
      <g
        transform="translate(450 141)"
        :opacity="connected ? 1 : 0"
        class="stroke-change"
      >
        <path d="M-120 0H120M0 -68V68" opacity=".4" stroke-dasharray="4 5" />
        <g
          class="text-accent"
          :transform="'rotate(' + angle + ')'"
          stroke-width="3"
        >
          <path d="M-80 0H80M-85 -10H-41M41 -10H85M-63 -10V0M63 -10V0" />
          <rect
            x="-21"
            y="-12"
            width="42"
            height="23"
            rx="6"
            fill="var(--panel)"
          />
          <circle r="6" />
        </g>
      </g>
      <text
        class="stroke-change text-muted"
        x="450"
        y="148"
        text-anchor="middle"
        :opacity="connected ? 0 : 1"
      >
        {{ uk ? 'Немає даних' : 'No data' }}
      </text>
      <text x="115" y="268" text-anchor="middle">Betaflight</text>
      <text x="450" y="268" text-anchor="middle">Betaflight App</text>
    </svg>
    <template #controls>
      <label
        >{{ uk ? 'Нахил плати' : 'Board tilt'
        }}<input
          v-model.number="angle"
          type="range"
          min="-35"
          max="35"
        /><output class="w-10">{{ angle }}°</output></label
      >
      <label
        ><input type="checkbox" v-model="connected" />{{
          uk ? 'Зв’язок із застосунком' : 'App connected'
        }}</label
      >
    </template>
    <template #caption>
      <b>{{
        uk
          ? 'Схематичний вигляд вкладки Setup.'
          : 'Simplified view of the Setup tab.'
      }}</b>
      {{
        connected
          ? uk
            ? 'Застосунок показує орієнтацію за даними контролера. Вимкни обмін даними й знову нахили плату.'
            : 'The app displays the orientation reported by the flight controller. Disconnect the app and tilt the board again.'
          : uk
            ? 'Застосунок більше не отримує показів. У цьому прикладі плата має окреме живлення, тож прошивка продовжує працювати.'
            : 'The app no longer receives data. In this example, the board has its own power supply, so the firmware keeps running.'
      }}
    </template>
  </StudyFrame>
</template>
