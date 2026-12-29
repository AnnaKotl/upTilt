<script setup lang="ts">
import { ref, computed } from 'vue';
import { stickPosition } from '../../../lib/study-models';
import type { Locale } from '../../../lib/i18n';
import StudyFrame from './StudyFrame.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const names = uk
  ? ['Рискання', 'Газ', 'Крен', 'Тангаж']
  : ['Yaw', 'Throttle', 'Roll', 'Pitch'];
const axes = ref([0, -60, 0, 0]);
const active = ref(1);
const step = ref(0);
function showAxis(position: number) {
  step.value = position % 400;
  const axis = Math.min(3, Math.floor(position / 100));
  active.value = [1, 0, 2, 3][axis];
  const amount = Math.round(Math.sin((Math.PI * (position % 100)) / 100) * 65);
  axes.value = [0, -60, 0, 0];
  axes.value[active.value] += amount;
}
const side = computed(() => Math.floor(active.value / 2));
function move(e: PointerEvent, i: number) {
  const el = e.currentTarget as HTMLElement;
  if (e.type === 'pointerdown') el.setPointerCapture(e.pointerId);
  if (!el.hasPointerCapture(e.pointerId)) return;
  const box = el.getBoundingClientRect();
  axes.value[i] = stickPosition(e.clientX - box.left, box.width);
  axes.value[i + 1] = -stickPosition(e.clientY - box.top, box.height);
  active.value = i;
}
</script>
<template>
  <StudyFrame
    :model-value="step"
    @update:model-value="showAxis"
    :sequence="[400, 50, 100, 150, 200, 250, 300, 350]"
    interpolate
    :title="uk ? 'Стіки в Mode 2' : 'Mode 2 stick inputs'"
  >
    <div class="mx-auto flex max-w-lg justify-between gap-5">
      <div v-for="i in [0, 2]" :key="i" class="flex-1">
        <div class="text-muted py-1 text-center font-mono text-xs">
          {{
            i === 0
              ? uk
                ? 'Лівий стік'
                : 'Left stick'
              : uk
                ? 'Правий стік'
                : 'Right stick'
          }}
        </div>
        <div
          data-drag
          class="cursor-crosshair touch-none select-none"
          aria-hidden="true"
          @pointerdown.prevent="move($event, i)"
          @pointermove="move($event, i)"
        >
          <svg viewBox="0 0 200 200">
            <rect
              x="8"
              y="8"
              width="184"
              height="184"
              rx="34"
              fill="var(--panel)"
              class="text-muted"
            />
            <g transform="translate(100 100)">
              <g
                v-for="n in 4"
                :key="n"
                :transform="'rotate(' + n * 90 + ')'"
                opacity=".5"
              >
                <path d="M-80 0H0M-80 -54V54" />
                <path
                  v-for="k in 9"
                  :key="k"
                  :d="'M-80 ' + (k * 12 - 60) + 'h' + (k === 5 ? 10 : 4)"
                />
                <circle cx="-71" cy="-71" r="5" />
              </g>
              <circle r="59" opacity=".2" />
              <circle r="39" opacity=".2" />
              <g
                class="stroke-change"
                :class="side === i / 2 ? 'text-accent' : 'text-muted'"
              >
                <path
                  :d="'M0 0L' + axes[i] * 0.8 + ' ' + -axes[i + 1] * 0.8"
                  stroke-width="9"
                  opacity=".45"
                />
                <g
                  :transform="
                    'translate(' +
                    axes[i] * 0.8 +
                    ' ' +
                    -axes[i + 1] * 0.8 +
                    ')'
                  "
                >
                  <path d="M-11 0H11M0 -11V11" stroke-width="2" />
                  <circle r="16" fill="var(--surface)" />
                  <circle r="12" stroke-dasharray="2 3" stroke-width="4" />
                  <circle r="7" fill="currentColor" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
    <template #controls>
      <div
        class="grid w-full max-w-lg gap-x-6 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-2"
      >
        <label
          v-for="(name, i) in names"
          :key="name"
          class="text-xs"
          @focusin="active = i"
          @pointerdown="active = i"
        >
          <span class="w-16">{{ name }}</span><input
            type="range"
            min="-100"
            max="100"
            v-model.number="axes[i]"
            :aria-label="name"
          />
          <output class="w-10 text-right">{{ axes[i] }}%</output>
        </label>
      </div>
    </template>
    <template #caption>
      <b>Mode 2.</b>
      {{
        uk
          ? 'Перетягни стік навскіс або зміни одну вісь повзунком. Стік залишиться там, де ти його відпустиш. Шкала від −100% до +100% показує хід стіка. Нуль — середина ходу.'
          : 'Drag a stick diagonally or use a slider to move it along one axis. In this demo, the stick stays where you leave it. The scale runs from −100% to +100%, with zero at the midpoint.'
      }}
    </template>
  </StudyFrame>
</template>
