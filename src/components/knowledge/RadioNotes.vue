<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import { radioTerms, signalNotes } from '../../data/radio-study';
import { pageUrl, type Locale } from '../../lib/i18n';
import { usePointerNote } from '../../lib/usePointerNote';
import { signalAreas, type RadioSignal } from '../../lib/radio-signal';
const { locale, signal } = defineProps<{
  locale: Locale;
  signal: RadioSignal;
}>();
const uk = locale === 'uk';
const language = uk ? 0 : 1;
const terms = Object.fromEntries(radioTerms.map((term) => [term.id, term]));
const { surface, noteAt, place } = usePointerNote();
const equipment = computed(() => [
  {
    name: signal.video
      ? uk
        ? 'Окуляри'
        : 'Goggles'
      : uk
        ? 'Пульт'
        : 'Controller',
    term: terms[signal.video ? 'VRX' : 'TX'],
  },
  { name: uk ? 'Коптер' : 'Drone', term: terms[signal.video ? 'VTX' : 'RX'] },
]);
const root = 'knowledge/radio';
const areas = computed(() => [
  ...signalAreas(signal).map((area) => {
    const note = signalNotes[area.id];
    return {
      id: area.id,
      d: area.d,
      transform: 'transform' in area ? area.transform : undefined,
      line: 'line' in area,
      name: note.title[language],
      body: note.body[language],
      href: pageUrl(locale, root + '/' + note.lesson),
    };
  }),
  ...equipment.value.map(({ name, term }, i) => ({
    id: i ? 'drone' : 'station',
    d: i ? 'M515 52h220v96H515Z' : 'M61 128h112v107H61Z',
    transform: undefined,
    line: false,
    name: name + ' · ' + term.id,
    body: term.name[language],
    href: pageUrl(locale, root) + '#term-' + term.id,
  })),
]);
const emit = defineEmits<{ inspect: [active: boolean] }>();
const active = ref<number | null>(null);
const shown = ref<(typeof areas.value)[number]>();
function inspect(index: number, event: MouseEvent | FocusEvent) {
  shown.value = areas.value[index];
  active.value = index;
  emit('inspect', true);
  place(event);
}
function clear() {
  active.value = null;
  emit('inspect', false);
}
// WebKit can blur a link between touchstart and the second click.
let tapped: Element | null = null;
function dismissOutside(event: PointerEvent) {
  if (tapped && !tapped.contains(event.target as Node)) {
    tapped = null;
    clear();
  }
}
onMounted(() => document.addEventListener('pointerdown', dismissOutside));
onBeforeUnmount(() =>
  document.removeEventListener('pointerdown', dismissOutside),
);
function follow(event: MouseEvent, index: number) {
  const link = event.currentTarget as Element;
  if (!event.detail || !matchMedia('(hover:none), (pointer:coarse)').matches)
    return;
  if (tapped === link) {
    tapped = null;
    clear();
    return;
  }
  event.preventDefault();
  tapped = link;
  inspect(index, event);
}
</script>
<template>
  <div
    ref="surface"
    class="absolute inset-0"
    @keydown.esc="
      tapped = null;
      clear();
    "
  >
    <svg class="h-full w-full" viewBox="0 0 760 328" preserveAspectRatio="none">
      <a
        v-for="(item, i) in areas"
        :key="item.id"
        :class="item.id"
        :href="item.href"
        :aria-label="item.name"
        :aria-describedby="active === i ? 'radio-note' : undefined"
        @pointerenter="$event.pointerType !== 'touch' && inspect(i, $event)"
        @pointermove="$event.pointerType !== 'touch' && place($event)"
        @pointerleave="$event.pointerType !== 'touch' && clear()"
        @focus="inspect(i, $event)"
        @blur="!tapped && clear()"
        @click="follow($event, i)"
      >
        <path
          :d="item.d"
          :transform="item.transform"
          :fill="item.line ? 'none' : 'currentColor'"
          :stroke="item.line ? 'currentColor' : 'none'"
          stroke-width="22"
          vector-effect="non-scaling-stroke"
        />
      </a>
    </svg>
    <div
      v-if="shown"
      id="radio-note"
      role="tooltip"
      :aria-hidden="active === null"
      :style="noteAt"
      class="pointer-events-none absolute z-10 text-sm leading-5"
    >
      <Transition name="signal" mode="out-in">
        <div
          :key="shown.id"
          class="bg-panel text-ink rounded-lg px-3 py-2 shadow-lg"
        >
          <b>{{ shown.name }}</b>
          <p class="text-muted">{{ shown.body }}</p>
        </div>
      </Transition>
    </div>
  </div>
</template>
<style scoped>
.signal-enter-active,
.signal-leave-active {
  transition: opacity 0.1s;
}
.signal-enter-from,
.signal-leave-to,
#radio-note[aria-hidden='true'] {
  opacity: 0;
}
@starting-style {
  #radio-note {
    opacity: 0;
  }
}
a path {
  opacity: 0;
  cursor: pointer;
}
#radio-note {
  width: min(17rem, calc(100% - 28px));
  transition: opacity 0.16s;
}
</style>
