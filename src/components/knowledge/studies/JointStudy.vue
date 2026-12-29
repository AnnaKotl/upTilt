<script setup lang="ts">
import { ref } from 'vue';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const part = ref(1);
const names = uk
  ? ['Вивід', 'Припій', 'Майданчик', 'Доріжка']
  : ['Lead', 'Solder', 'Pad', 'Trace'];
const notes = uk
  ? [
      'Металева ніжка належить компоненту. Її кінець лежить над відкритою ділянкою міді.',
      'Застиглий припій охоплює вивід і з’єднує його з майданчиком. Збільшений розріз показує, де саме виникає контакт.',
      'Це широка ділянка міді без захисної маски. Доріжка та майданчик можуть бути одним суцільним шматком міді.',
      'Вузька смуга міді продовжується під захисною маскою до іншого контакту. Вигини визначає розташування деталей.',
    ]
  : [
      'The metal leg belongs to the component. Its end lies over an exposed area of copper.',
      'Solid solder surrounds the lead and joins it to the pad. The enlarged section shows where they touch.',
      'This wider copper area is exposed through the protective mask. The pad and trace can be one continuous piece of copper.',
      'A narrow copper strip continues beneath the mask to another contact. The bends follow the layout of the board.',
    ];
</script>
<template>
  <StudyFrame
    v-model="part"
    :sequence="[1, 2, 3, 0]"
    :title="uk ? 'Паяний контакт зблизька' : 'A solder joint up close'"
  >
    <svg viewBox="0 0 600 294" aria-hidden="true">
      <defs>
        <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 9 9 0" stroke="var(--muted)" opacity=".35" />
        </pattern>
        <clipPath id="magnified"><circle cx="437" cy="137" r="127" /></clipPath>
      </defs>
      <g class="text-muted">
        <rect
          x="12"
          y="45"
          width="220"
          height="185"
          rx="16"
          fill="var(--panel)"
        />
        <circle v-for="y in [66, 210]" :key="y" cx="32" :cy="y" r="8" />
        <path
          d="M50 74H169L196 101V122M45 188H145L164 207H209M45 178H151L170 197H209"
          opacity=".45"
        />
        <rect
          x="33"
          y="100"
          width="65"
          height="64"
          rx="4"
          fill="var(--surface)"
        />
        <path d="M42 100V164M88 100V164" />
        <path d="M145 95 410 13M145 177 410 261" stroke-dasharray="4 5" />
        <circle cx="133" cy="136" r="42" stroke-width="2" />
      </g>
      <path
        d="M135 136h33l34 34h25"
        stroke-width="9"
        class="stroke-change cursor-pointer"
        @click="part = 3"
        :class="part === 3 ? 'text-accent' : 'text-muted'"
      />
      <rect
        x="108"
        y="115"
        width="48"
        height="42"
        rx="2"
        class="stroke-change cursor-pointer"
        @click="part = 2"
        :class="part === 2 ? 'text-accent' : 'text-muted'"
        fill="currentColor"
      />
      <rect
        x="111"
        y="120"
        width="38"
        height="32"
        rx="6"
        class="stroke-change cursor-pointer"
        @click="part = 1"
        :class="part === 1 ? 'text-accent' : 'text-ink'"
        fill="currentColor"
      />
      <path
        d="M98 136H136"
        stroke-width="18"
        class="stroke-change cursor-pointer"
        @click="part = 0"
        :class="part === 0 ? 'text-accent' : 'text-muted'"
      />
      <g clip-path="url(#magnified)">
        <circle cx="437" cy="137" r="127" fill="var(--surface)" />
        <path d="M306 179H569V234H306Z" fill="url(#hatch)" />
        <path
          d="M306 153H365V179H306M500 149H570V166H500Z"
          fill="var(--panel)"
        />
        <path d="M306 43H361V124H306Z" fill="var(--panel)" />
        <g
          v-for="(d, i) in [
            'M361 76H378Q412 76 412 114V128Q412 141 426 141H462V156H421Q397 156 397 132V112Q397 91 378 91H361Z',
            'M371 166Q395 157 397 119V132Q397 156 421 156H462V141Q474 162 495 166Z',
            'M371 166H495V179H371Z',
            'M495 166H573V179H495Z',
          ]"
          :key="i"
          class="stroke-change cursor-pointer"
          @click="part = i"
          :class="part === i ? 'text-accent' : 'text-muted'"
        >
          <path
            :d
            fill="currentColor"
            :fill-opacity="part === i ? 0.88 : 0.22"
            stroke-width="2"
          />
        </g>
        <g
          class="text-accent moving pointer-events-none"
          :style="{
            transform:
              'translate(' +
              [405, 472, 438, 522][part] +
              'px,' +
              [112, 159, 172, 172][part] +
              'px)',
          }"
        >
          <path d="M0 -65V-6m-5 -9 5 9 5 -9" stroke-width="2.5" />
          <circle r="4" fill="var(--surface)" />
        </g>
      </g>
      <circle cx="437" cy="137" r="127" class="text-muted" />
      <text x="120" y="279" text-anchor="middle">
        {{ uk ? 'Згори' : 'Top view' }}
      </text>
      <text x="437" y="289" text-anchor="middle">
        {{ uk ? 'Розріз' : 'Section' }}
      </text>
    </svg>
    <template #controls
      ><button
        v-for="(name, i) in names"
        :key="name"
        :aria-pressed="part === i"
        @click="part = i"
      >
        {{ name }}
      </button></template
    >
    <template #caption>{{ notes[part] }}</template>
  </StudyFrame>
</template>
