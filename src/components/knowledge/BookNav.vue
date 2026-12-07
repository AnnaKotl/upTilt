<script setup lang="ts">
import { usePageLanguage } from '../../lib/page-language';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import Icon from '../ui/Icon.vue';
import { topics } from '../../data/topics';
import { pageUrl, t, type Locale } from '../../lib/i18n';
import { board, height, port, trace, traces } from '../../lib/book-circuit';
const input = defineProps<{ locale: Locale }>();
const locale = usePageLanguage(input.locale);
const expanded = ref(false);
const trigger = ref<HTMLAnchorElement>();
const menu = ref<HTMLElement>();
const clocks = ref(traces.map((_, i) => ({ period: 4.5, delay: -i * 0.61 })));
let touchActivation = false;
function activate(event: MouseEvent) {
  const firstTap = touchActivation && !expanded.value;
  touchActivation = false;
  if (!firstTap || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  expanded.value = true;
  requestAnimationFrame(() =>
    menu.value?.scrollIntoView({
      block: 'nearest',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    }),
  );
}
function dismissOutside(event: PointerEvent) {
  if (expanded.value && !menu.value?.contains(event.target as Node)) close();
}
onMounted(() => {
  document.addEventListener('pointerdown', dismissOutside);
  clocks.value = traces.map(() => {
    const period = 3.6 + Math.random() * 2.3;
    return { period, delay: -Math.random() * period };
  });
});
let hoverTimer = 0;
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', dismissOutside);
  clearTimeout(hoverTimer);
});
function close() {
  clearTimeout(hoverTimer);
  expanded.value = false;
}
function escape() {
  trigger.value?.focus();
  close();
}
function leave(event: FocusEvent) {
  if (!menu.value?.contains(event.relatedTarget as Node)) close();
}
function hover(event: PointerEvent) {
  clearTimeout(hoverTimer);
  if (event.pointerType === 'mouse')
    hoverTimer = window.setTimeout(() => (expanded.value = true), 115);
}
function focusBook() {
  if (!touchActivation && trigger.value?.matches(':focus-visible'))
    expanded.value = true;
}
function cancelHover() {
  clearTimeout(hoverTimer);
}
function pointerLeave(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return;
  clearTimeout(hoverTimer);
  if (!menu.value?.contains(document.activeElement))
    hoverTimer = window.setTimeout(close, 460);
}
</script>
<template>
  <nav
    ref="menu"
    class="book-nav"
    :aria-label="t(locale).knowledge"
    @keydown.esc.prevent="escape"
    @focusout="leave"
    @pointerenter="cancelHover"
    @pointerleave="pointerLeave"
  >
    <div
      class="core-cluster"
      :style="{ '--tree-height': height + 'px' }"
      :data-open="expanded"
    >
      <a
        ref="trigger"
        :href="pageUrl(locale, 'knowledge')"
        class="book-trigger"
        aria-controls="book-branches"
        :aria-expanded="expanded"
        :aria-label="t(locale).knowledge"
        @pointerdown="touchActivation = $event.pointerType !== 'mouse'"
        @keydown="touchActivation = false"
        @click="activate"
        @pointerenter="hover"
        @focus="focusBook"
      >
        <svg
          class="pcb-island"
          viewBox="-158 -104 316 208"
          fill="none"
          aria-hidden="true"
        >
          <g v-for="(trace, i) in traces" :key="trace.d">
            <path
              :d="trace.d"
              class="pcb-route"
              :class="{ 'pcb-faint': trace.faint }"
            />
            <path
              :d="trace.d"
              pathLength="100"
              class="pcb-current"
              :style="{
                '--pulse-period': clocks[i].period + 's',
                '--pulse-delay': clocks[i].delay + 's',
              }"
            />
            <g
              :transform="`translate(${trace.x} ${trace.y})`"
              class="pcb-terminal"
              :class="{ 'pcb-faint': trace.faint }"
            >
              <circle v-if="trace.kind === 'via'" r="2.6" />
              <g v-else-if="trace.kind === 'chip'">
                <rect x="-4" y="-4" width="8" height="8" rx="1" />
                <path
                  d="M-2 -4v-2m4 2v-2m-4 10v2m4-2v2M-4 -2h-2m2 4h-2m10-4h2m-2 4h2"
                />
              </g>
              <rect v-else x="-3.5" y="-1.9" width="7" height="3.8" rx=".6" />
            </g>
          </g>
        </svg>
        <span class="book-chip"><Icon name="book" /></span>
      </a>
      <Transition name="branch-fade"
        ><div
          id="book-branches"
          v-show="expanded"
          :inert="!expanded"
          class="core-branches"
        >
          <svg
            class="core-copper"
            :viewBox="`0 0 ${board.width} ${height}`"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g
              v-for="(topic, i) in topics"
              :key="topic.id"
              :style="{ '--delay': i * 23 + 'ms' }"
            >
              <path :d="trace(i)" pathLength="1" />
              <path
                class="trace-rail"
                :d="trace(i)"
                :transform="'translate(' + (i % 2 ? 2 : -2) + ' 2)'"
                pathLength="1"
              />
              <path class="trace-current" :d="trace(i)" pathLength="1" />
              <circle :cx="port(i).x" :cy="port(i).y" r="4" />
            </g>
          </svg>
          <a
            v-for="(topic, i) in topics"
            :key="topic.id"
            class="core-port"
            :class="{ 'label-below': port(i).y >= height / 2 }"
            :href="pageUrl(locale, 'knowledge/' + topic.id)"
            :aria-label="topic.title[locale]"
            :style="{
              '--x': (port(i).x / board.width) * 100 + '%',
              '--y': (port(i).y / height) * 100 + '%',
              '--delay': i * 23 + 'ms',
            }"
            ><Icon :name="topic.icon" /><span>{{
              topic.title[locale]
            }}</span></a
          >
        </div></Transition
      >
    </div>
  </nav>
</template>

<style scoped>
.pcb-island {
  pointer-events: none;
  position: absolute;
  top: 50%;
  left: 50%;
  width: clamp(18rem, 36vw, 40rem);
  height: auto;
  max-width: none;
  overflow: visible;
  transform: translate(-50%, -50%);
  color: var(--muted);
  opacity: 0.44;
  transition: opacity 0.35s;
}
.pcb-route,
.pcb-terminal {
  stroke: currentColor;
  stroke-width: 0.65;
  opacity: 0.36;
}
.pcb-terminal {
  fill: var(--surface);
}
.pcb-faint {
  opacity: 0.22;
}
.pcb-current {
  visibility: hidden;
}
:global(
  [data-airborne][data-hero-awake] .hero-shot [data-open='false'] .pcb-current
) {
  visibility: visible;
  animation-play-state: running;
}
[data-open='true'] .pcb-island {
  opacity: 0.13;
}
@media (max-width: 840px), (max-height: 379px) {
  .pcb-island {
    width: clamp(10rem, 53vw, 16rem);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pcb-current {
    display: none;
  }
}
</style>
