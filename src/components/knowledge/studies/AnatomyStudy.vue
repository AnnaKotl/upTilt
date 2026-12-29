<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const layer = ref(1);
const parts = uk
  ? ['Рама', 'Плата', 'Мотори й пропелери', 'Камера']
  : ['Frame', 'Board', 'Motors and props', 'Camera'];
const notes = uk
  ? [
      'Чотири кільця захищають лопаті. Придивись до спиць у центрі кожного кільця — тут рама тримає мотор.',
      'На одній платі можуть бути і польотний контролер, і регулятори. Контролер обчислює команду, а регулятор керує живленням мотора.',
      'Вал двигуна обертає пропелер. Пунктир проходить через центр пропелера, двигуна й захисного кільця.',
      'Об’єктив спрямований уперед між двома захисними кільцями. Камера формує зображення, а відеопередавач надсилає його на приймач.',
    ]
  : [
      'Four guards surround the blades. The spokes at the centre of each ring hold the motor in place.',
      'The flight controller works out what each motor should do. The electronic speed controllers drive the motors. Both can share a single board.',
      'Each motor shaft spins a propeller. Follow the dotted line through the centres of the propeller, motor and guard.',
      'The lens faces forward between the two front guards. The video transmitter sends the camera feed to the receiver in your goggles.',
    ];
const hubs = [
  [169, 210],
  [300, 153],
  [431, 210],
  [300, 267],
];
const labels = [
  [143, 256, 40, 298],
  [285, 151, 20, 103],
  [432, 113, 497, 55],
  [318, 63, 440, 31],
];
</script>
<template>
  <StudyFrame
    v-model="layer"
    :sequence="[1, 2, 0, 3]"
    :title="
      uk ? 'Вузли вупа на рознесеному кресленні' : 'Exploded view of a whoop'
    "
  >
    <svg viewBox="0 0 600 335" aria-hidden="true">
      <defs>
        <g id="guard">
          <ellipse rx="88" ry="38" cy="9" fill="var(--surface)" />
          <path d="M-88 9V0M88 9V0M-78 -18V26M78 -18V26M-40 34V43M40 34V43" />
          <ellipse rx="88" ry="38" fill="var(--surface)" />
          <ellipse rx="83" ry="35" />
          <path d="M-83 -1H83V2H-83ZM-2 -35H2V35H-2Z" />
          <ellipse rx="16" ry="8" fill="var(--panel)" />
        </g>
        <g id="propulsion">
          <path d="M-16 -45V-27A16 7 0 0 0 16 -27V-45" fill="var(--panel)" />
          <ellipse rx="16" ry="7" cy="-45" fill="var(--surface)" />
          <path
            d="M-12 -37V-25M-7 -36V-23M0 -36V-23M7 -36V-23M12 -37V-25M0 -45V-73"
          />
          <g transform="translate(0 -81) scale(1 .43)">
            <path
              v-for="n in 3"
              :key="n"
              :transform="'rotate(' + (n * 120 + 24) + ')'"
              d="M2 -6C24 -13 45 -16 69 -5Q78 3 68 8C53 12 33 2 2 6Z"
              fill="var(--surface)"
              stroke-width="2.8"
            />
            <circle r="9" fill="var(--panel)" />
          </g>
        </g>
      </defs>
      <g
        class="stroke-change cursor-pointer"
        @click="layer = 0"
        :class="layer === 0 ? 'text-accent' : 'text-muted'"
        :opacity="layer === 0 ? 1 : 0.62"
      >
        <use v-for="([x, y], i) in hubs" :key="i" href="#guard" :x :y />
        <path d="M250 210 300 188 350 210 300 232Z" fill="var(--surface)" />
      </g>
      <g stroke-dasharray="3 5" opacity=".45" pointer-events="none">
        <path
          v-for="([x, y], i) in hubs"
          :key="i"
          :d="'M' + x + ' ' + y + 'v-115'"
        />
        <path d="M266 204V136M334 204V136M300 133V60" />
      </g>
      <g
        class="stroke-change cursor-pointer"
        @click="layer = 2"
        :class="layer === 2 ? 'text-accent' : 'text-muted'"
        :opacity="layer === 2 ? 1 : 0.57"
      >
        <use v-for="([x, y], i) in hubs" :key="i" href="#propulsion" :x :y />
      </g>
      <g
        class="stroke-change cursor-pointer"
        @click="layer = 1"
        :class="layer === 1 ? 'text-accent' : 'text-ink'"
        fill="var(--surface)"
        :opacity="layer === 1 ? 1 : 0.75"
      >
        <path d="M233 152 300 122 367 152V158L300 188 233 158Z" />
        <path d="M233 152 300 182 367 152M300 182V188" />
        <g transform="translate(300 152) scale(1 .45) rotate(45)">
          <rect x="-17" y="-17" width="34" height="34" fill="var(--panel)" />
          <g v-for="n in 4" :key="n" :transform="'rotate(' + n * 90 + ')'">
            <circle cx="35" cy="35" r="5" />
            <path v-for="p in 6" :key="p" :d="'M' + (p * 5 - 18) + ' -17v-9'" />
            <rect x="-15" y="-39" width="31" height="8" />
          </g>
        </g>
      </g>
      <g
        class="stroke-change cursor-pointer"
        @click="layer = 3"
        :class="layer === 3 ? 'text-accent' : 'text-ink'"
        fill="var(--surface)"
      >
        <path d="M265 71V40L297 25 333 38V73L301 90Z" />
        <path d="M265 40 301 54 333 38M301 54V90" />
        <g transform="translate(316 71) skewY(-22)">
          <ellipse rx="17" ry="19" />
          <circle r="13" />
          <circle r="8" fill="var(--panel)" />
          <path d="M-4 -3Q-2 -6 2 -5" />
        </g>
      </g>
      <g
        v-for="([x, y, tx, ty], i) in labels"
        :key="i"
        class="stroke-change cursor-pointer"
        @click="layer = i"
        :class="i === layer ? 'text-accent' : 'text-muted'"
      >
        <path
          class="leader"
          :d="
            'M' +
            x +
            ' ' +
            y +
            'L' +
            (tx + (tx > 300 ? -25 : 75)) +
            ' ' +
            ty +
            'H' +
            tx
          "
        />
        <circle :cx="x" :cy="y" r="3" fill="currentColor" />
        <text :x="tx" :y="ty - 9" :text-anchor="tx > 300 ? 'middle' : 'start'">
          {{ [parts[0], 'FC / ESC', uk ? 'Тяга' : 'Thrust', parts[3]][i] }}
        </text>
      </g>
    </svg>
    <template #controls
      ><button
        v-for="(name, i) in parts"
        :key="i"
        :aria-pressed="i === layer"
        @click="layer = i"
      >
        {{ name }}
      </button></template
    >
    <template #caption>{{ notes[layer] }}</template>
  </StudyFrame>
</template>
