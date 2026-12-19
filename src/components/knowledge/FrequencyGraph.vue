<script setup lang="ts">
import { computed, ref } from 'vue';
import type { Locale } from '../../lib/i18n';
import { useDemonstration } from '../../lib/useDemonstration';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const { surface, frame, inspecting } = useDemonstration(2, 5000);
const cycles = computed(() => (frame.value ? 4 : 2));
const period = computed(() => {
  const seconds = (1 / cycles.value).toLocaleString(uk ? 'uk' : 'en');
  return uk ? `Один період · ${seconds} с` : `One period · ${seconds} s`;
});
const selected = ref(0);
function showCycle(event: PointerEvent | MouseEvent) {
  const box = (event.currentTarget as SVGElement).getBoundingClientRect();
  const x = (((event.clientX - box.left) * 416) / box.width - 8) / 400;
  selected.value = Math.max(
    0,
    Math.min(cycles.value - 1, Math.floor(x * cycles.value)),
  );
  inspecting.value = true;
}
function wave(cycles: number) {
  return Array.from(
    { length: 401 },
    (_, x) =>
      `${x ? 'L' : 'M'}${x + 8} ${(47 - 32 * Math.sin((2 * Math.PI * cycles * x) / 400)).toFixed(2)}`,
  ).join(' ');
}
const paths = [wave(2), wave(4)];
</script>
<template>
  <figure ref="surface" class="mt-4 mb-2">
    <div class="text-accent flex min-h-9 items-center gap-2 font-mono text-xs">
      <b>{{ cycles }} {{ uk ? 'Гц' : 'Hz' }}</b>
      <div class="text-muted grid">
        <span
          class="col-start-1 row-start-1 transition-opacity"
          :class="{ 'opacity-0': inspecting }"
          :aria-hidden="inspecting"
        >
          · {{ cycles }} {{ uk ? 'коливання за секунду' : 'cycles per second' }}
        </span>
        <span
          class="col-start-1 row-start-1 transition-opacity"
          :class="{ 'opacity-0': !inspecting }"
          :aria-hidden="!inspecting"
        >
          · {{ period }}
        </span>
      </div>
    </div>
    <svg
      viewBox="0 0 416 117"
      class="text-accent w-full rounded-lg"
      role="img"
      tabindex="0"
      :aria-label="
        (uk ? 'Коливання за секунду. ' : 'Cycles per second. ') + period
      "
      @pointermove="$event.pointerType !== 'touch' && showCycle($event)"
      @pointerleave="$event.pointerType !== 'touch' && (inspecting = false)"
      @focus="
        selected = 0;
        inspecting = true;
      "
      @blur="inspecting = false"
      @keydown.esc="inspecting = false"
      @click="
        ($event.currentTarget as SVGElement).focus();
        showCycle($event);
      "
    >
      <g
        class="cycle"
        :opacity="inspecting ? 1 : 0"
        :style="{
          transform: 'translateX(' + (8 + (selected * 400) / cycles) + 'px)',
        }"
        fill="currentColor"
      >
        <rect y="4" :width="400 / cycles" height="86" rx="3" opacity=".09" />
        <circle cy="47" r="2.6" />
        <circle :cx="400 / cycles" cy="47" r="2.6" />
      </g>
      <path
        d="M8 4V90 M408 4V90 M8 47H408 M208 4V90"
        stroke="var(--line)"
        stroke-dasharray="3 4"
      />
      <g data-trace>
        <path
          v-for="(d, i) in paths"
          :key="i"
          :d="d"
          stroke="currentColor"
          stroke-width="2"
          fill="none"
          :opacity="frame === i ? 1 : 0"
          style="transition: opacity 0.55s"
        />
      </g>
      <g fill="var(--muted)" class="font-mono" font-size="12">
        <text x="8" y="110">0</text>
        <text x="208" text-anchor="middle" y="110">
          {{ uk ? '0,5' : '0.5' }}
        </text>
        <text x="408" y="110" text-anchor="end">1 {{ uk ? 'с' : 's' }}</text>
      </g>
    </svg>
  </figure>
</template>
<style scoped>
.cycle {
  transition:
    opacity var(--ui-motion),
    transform var(--ui-motion);
}
svg {
  transition: outline-color var(--ui-motion);
  outline-color: transparent;
}
svg:focus-visible {
  outline-color: var(--accent);
}
@media (max-width: 600px) {
  text {
    font-size: 16px;
  }
}
</style>
