<script setup lang="ts">
import { useDemonstration } from '../../../lib/useDemonstration';
import { watch } from 'vue';
const { sequence, title, interpolate } = defineProps<{
  title: string;
  sequence: number[];
  interpolate?: boolean;
}>();
const value = defineModel<number>({ required: true });
const { surface, frame, inspecting, running } = useDemonstration(
  sequence.length,
  4400,
  'manual',
);
watch(frame, (n, _, cleanup) => {
  if (!running.value) return;
  const next = sequence[n];
  if (!interpolate) {
    value.value = next;
    return;
  }
  const start = performance.now();
  const from = value.value;
  let handle = 0;
  function tick(now: number) {
    if (!running.value) return;
    const t = Math.min(1, Math.max(0, (now - start) / 850));
    value.value = Math.round(from + (next - from) * t * t * (3 - 2 * t));
    if (t < 1) handle = requestAnimationFrame(tick);
  }
  handle = requestAnimationFrame(tick);
  cleanup(() => cancelAnimationFrame(handle));
});
</script>

<template>
  <figure ref="surface" data-study :aria-label="title" class="my-7">
    <div class="drawing relative" data-instrument><slot /></div>
    <div
      class="settings flex flex-wrap items-center justify-center gap-x-5 gap-y-1 py-2 font-mono text-sm"
    >
      <slot name="controls" />
    </div>
    <figcaption
      class="text-muted mt-2 text-sm leading-6 sm:text-base"
      :aria-live="inspecting ? 'polite' : 'off'"
    >
      <span :key="interpolate ? 0 : value" class="study-caption block"
        ><slot name="caption"
      /></span>
    </figcaption>
  </figure>
</template>
<style>
@media (prefers-reduced-motion: no-preference) {
  .study-caption {
    animation: study-caption-in 350ms var(--ui-ease);
  }
  @keyframes study-caption-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
}
[data-study] .leader {
  stroke: var(--muted);
  stroke-width: 1.35;
  stroke-dasharray: 4 6;
  opacity: 0.75;
}
[data-study] .drawing {
  max-width: 46rem;
  margin-inline: auto;
  color: var(--ink);
}
[data-study] .drawing svg {
  overflow: hidden;
  width: 100%;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}
[data-study] svg text {
  fill: currentColor;
  stroke: none;
  font: 500 17px var(--font-mono);
}
[data-study] :is(.stroke-change, .moving) {
  transition:
    color 470ms var(--ui-ease),
    opacity 470ms var(--ui-ease),
    transform 480ms var(--ui-ease);
}
[data-study] .settings :is(label, button) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: var(--tap);
  cursor: pointer;
  color: var(--muted);
  transition:
    color var(--ui-motion),
    box-shadow var(--ui-motion);
}
[data-study] .settings button:is(:hover, :focus-visible, [aria-pressed='true']),
[data-study] b {
  color: var(--ink);
}
[data-study] .settings button[aria-pressed='true'] {
  color: var(--accent);
  box-shadow: inset 0 -2px var(--accent);
}
[data-study] .settings label:has(input[type='range']) {
  flex: 1 1 17rem;
  max-width: 30rem;
}
[data-study] input {
  accent-color: var(--accent);
  cursor: pointer;
}
[data-study] input[type='range'] {
  min-width: 4rem;
  flex: 1;
  width: 0;
  height: var(--tap);
  appearance: none;
  background: linear-gradient(var(--muted), var(--muted)) center / 100% 1px
    no-repeat;
}
[data-study] input[type='range']::-webkit-slider-thumb {
  appearance: none;
  width: 1rem;
  height: 1rem;
  background: var(--accent);
  border: 3px solid var(--surface);
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--accent);
}
[data-study] input[type='range']::-moz-range-thumb {
  width: 0.75rem;
  height: 0.75rem;
  background: var(--accent);
  border: 3px solid var(--surface);
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--accent);
}
[data-study] output {
  color: var(--accent);
  font-variant-numeric: tabular-nums;
}
[data-study] figcaption {
  min-height: 4.5em;
}
@media (max-width: 520px) {
  [data-study] figcaption {
    min-height: 7em;
  }
  [data-study] svg text {
    font-size: 21px;
  }
  [data-study] .settings {
    column-gap: 0.9rem;
    font-size: 0.8rem;
  }
}
</style>
