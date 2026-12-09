<script setup lang="ts">
import { usePageLanguage } from '../../lib/page-language';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import BookCircuitDecoration from './BookCircuitDecoration.vue';
import BookIdleCircuit from './BookIdleCircuit.vue';
import Icon from '../ui/Icon.vue';
import { pageUrl, t, type Locale } from '../../lib/i18n';
import { board, circuitPorts } from '../../lib/book-circuit';
const input = defineProps<{ locale: Locale }>();
const locale = usePageLanguage(input.locale);
const expanded = ref(false);
const portrait = ref(false);
const branches = computed(() => circuitPorts(portrait.value));
let layout: MediaQueryList | undefined;
function syncLayout() {
  portrait.value = layout?.matches ?? false;
}
const trigger = ref<HTMLAnchorElement>();
const menu = ref<HTMLElement>();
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
  layout = matchMedia('(max-width: 840px) and (orientation: portrait)');
  syncLayout();
  layout.addEventListener('change', syncLayout);
  document.addEventListener('pointerdown', dismissOutside);
});
let hoverTimer = 0;
onBeforeUnmount(() => {
  layout?.removeEventListener('change', syncLayout);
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
// WebKit moves focus to main on a mouse press unless the link takes it.
function focusPort(event: MouseEvent) {
  (event.currentTarget as HTMLAnchorElement).focus({ preventScroll: true });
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
      :style="{ '--tree-height': board.height + 'px' }"
      :data-open="expanded"
    >
      <BookCircuitDecoration :expanded="expanded" :branches="branches" />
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
        <BookIdleCircuit :expanded="expanded" />
        <span class="book-chip"><Icon name="book" /></span>
      </a>
      <Transition name="branch-fade"
        ><div
          id="book-branches"
          v-show="expanded"
          :inert="!expanded"
          class="core-branches"
        >
          <a
            v-for="{ topic, x, y, delay } in branches"
            :key="topic.id"
            class="core-port"
            @mousedown.left.prevent="focusPort"
            :class="{ 'label-below': y >= board.height / 2 }"
            :href="pageUrl(locale, 'knowledge/' + topic.id)"
            :aria-label="topic.title[locale]"
            :style="{
              '--x': (x / board.width) * 100 + '%',
              '--y': (y / board.height) * 100 + '%',
              '--delay': delay,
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
