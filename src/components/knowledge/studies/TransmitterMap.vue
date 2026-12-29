<script setup lang="ts">
import { useDemonstration } from '../../../lib/useDemonstration';
import { ref, computed, watch } from 'vue';
import type { Locale } from '../../../lib/i18n';
import { controls, controlGroups } from '../../../data/transmitter-map';
const { locale } = defineProps<{ locale: Locale }>();
const i = locale === 'uk' ? 0 : 1;
const tour = ['SH', 'SF', 'S1', 'LS', 'SYS', 'MDL'];
const chosen = ref(tour[0]);
const { surface, frame, inspecting } = useDemonstration(
  tour.length,
  6000,
  'manual',
);
watch(frame, (index) => {
  if (!inspecting.value) chosen.value = tour[index];
});
const selected = computed(() => controls.find((c) => c.id === chosen.value)!);
</script>
<template>
  <figure
    ref="surface"
    class="my-5"
    aria-label="RadioMaster TX16S MK3"
    data-transmitter
  >
    <div class="grid items-center gap-x-6 xl:grid-cols-[1.1fr_1fr]">
      <svg
        data-instrument
        viewBox="0 0 600 574"
        class="mx-auto w-full max-w-lg"
        aria-hidden="true"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
        fill="var(--surface)"
      >
        <path
          d="M270 84V33H96Q88 33 88 15T96 4H504Q512 4 512 18T504 33H330V84"
        />
        <path
          d="M39 153Q41 105 82 83L174 62H426L518 83Q559 105 561 153L577 305Q582 336 559 362L553 537Q553 559 522 559H78Q47 559 47 537L41 362Q18 336 23 305Z"
          fill="var(--panel)"
        />
        <path
          d="M55 294 113 362H487L545 294M262 105H338M282 126H318M282 134H318M282 142H318"
          class="text-muted"
          fill="none"
        />
        <circle cx="300" cy="282" r="12" />
        <circle cx="300" cy="282" r="7" />
        <g
          v-for="c in controls"
          :key="c.id"
          :data-control="c.id"
          class="cursor-pointer transition-colors"
          :class="chosen === c.id ? 'text-accent' : 'text-muted'"
          :transform="'translate(' + c.x + ' ' + c.y + ')'"
          @click="chosen = c.id"
          :stroke-width="chosen === c.id ? 3.5 : 1.8"
        >
          <g v-if="c.shape === 'toggle'">
            <circle r="16" />
            <path d="M-4 0 -8 -24H8L4 0Z" fill="currentColor" />
            <rect
              x="-22"
              y="-29"
              width="44"
              height="69"
              fill="transparent"
              stroke="none"
            />
            <text
              :x="c.id === 'SE' ? -30 : c.id === 'SG' ? 30 : 0"
              :y="['SE', 'SG'].includes(c.id) ? 10 : 34"
            >
              {{ c.id }}
            </text>
          </g>
          <g v-else-if="c.shape === 'stick'">
            <circle r="75" />
            <circle r="68" stroke-dasharray="1 4" />
            <circle r="56" />
            <path d="M0 -53V30M-53 0H53" opacity=".4" />
            <circle r="22" />
            <circle r="14" stroke-width="5" stroke-dasharray="3 3" />
            <text y="46">{{ c.id }}</text>
          </g>
          <g v-else-if="c.shape === 'dial'">
            <circle r="23" />
            <circle r="18" stroke-dasharray="2 4" />
            <path d="M0 0 -5 -16" stroke-width="4" />
            <text y="45">{{ c.id }}</text>
          </g>
          <g
            v-else-if="c.shape === 'trim'"
            :transform="c.y === 320 ? 'rotate(90)' : undefined"
          >
            <rect x="-12" y="-24" width="24" height="48" rx="8" />
            <path d="M-8 0H8" />
          </g>
          <g v-else-if="c.shape === 'slider' || c.shape === 'wheel'">
            <rect
              x="-16"
              :y="c.shape === 'slider' ? -35 : -58"
              width="32"
              :height="c.shape === 'slider' ? 70 : 116"
              rx="12"
            />
            <path v-for="n in 9" :key="n" :d="'M-12 ' + (n * 6 - 30) + 'h24'" />
            <text :y="c.shape === 'slider' ? 56 : 85">{{ c.id }}</text>
          </g>
          <g v-else-if="c.shape === 'screen'">
            <rect x="-164" y="-89" width="328" height="178" rx="8" />
            <rect x="-154" y="-79" width="308" height="158" rx="3" />
            <text>TX16S MK3</text>
            <text y="29" style="font-size: 14px">EdgeTX</text>
          </g>
          <g v-else-if="c.shape === 'position'">
            <circle r="15" />
            <text y="6">{{ c.id }}</text>
          </g>
          <g v-else>
            <rect x="-31" y="-16" width="62" height="32" rx="9" />
            <text y="6">{{ c.id }}</text>
          </g>
        </g>
      </svg>
      <div class="grid grid-cols-2 gap-x-2 gap-y-3 xl:grid-cols-1">
        <fieldset
          v-for="g in controlGroups"
          :key="g.name[1]"
          class="min-w-0 last:col-span-full"
        >
          <legend class="text-muted text-xs">{{ g.name[i] }}</legend>
          <div class="flex flex-wrap gap-1">
            <button
              v-for="c in g.items"
              :key="c.id"
              :aria-pressed="c.id === chosen"
              class="hover:text-accent aria-pressed:bg-panel aria-pressed:text-accent min-h-11 min-w-10 cursor-pointer rounded px-1 font-mono text-sm transition-colors"
              @click="chosen = c.id"
            >
              {{ c.id }}
            </button>
          </div>
        </fieldset>
      </div>
    </div>
    <figcaption
      :aria-live="inspecting ? 'polite' : 'off'"
      class="text-muted mt-4 min-h-24 leading-7"
    >
      <b class="text-accent mr-2 font-mono">{{ chosen }}</b>{{
        selected.note[i]
      }}
    </figcaption>
  </figure>
</template>
<style scoped>
text {
  text-anchor: middle;
  fill: currentColor;
  paint-order: stroke;
  stroke: var(--surface);
  stroke-width: 4px;
  font: 600 17px var(--font-mono);
}
@media (max-width: 1279px) {
  button {
    scroll-margin-top: 9rem;
  }
  figure {
    display: flex;
    flex-direction: column;
  }
  figure > div {
    display: contents;
  }
  figure > div > div {
    order: 2;
  }
  figcaption {
    order: 1;
    position: sticky;
    top: 0;
    z-index: 1;
    background: var(--surface);
    padding-block: 0.5rem;
    font-size: 0.94rem;
    line-height: 1.55;
  }
}
</style>
