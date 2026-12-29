<script setup lang="ts">
import { usePageLanguage } from '../../lib/page-language';
import { usePointerNote } from '../../lib/usePointerNote';
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useStudySelection } from '../../lib/useStudySelection';
import { type Locale } from '../../lib/i18n';
import { fields, fieldMarks } from '../../data/osd-fields';
import GoggleLandscape from './GoggleLandscape.vue';
import StudyNote from './StudyNote.vue';
import Icon from '../ui/Icon.vue';
const input = defineProps<{ locale: Locale }>();
const locale = usePageLanguage(input.locale);
const modal = ref<InstanceType<typeof StudyNote>>(),
  chapter = ref<HTMLElement>();
const phase = ref(0);
const time = ref(0),
  throttle = ref(0),
  spentVoltage = ref(0),
  usedCharge = ref(0),
  north = ref(0),
  east = ref(0);
const heading = computed(() => 18 * Math.sin(time.value / 16));
const exhausted = computed(() => spentVoltage.value >= 2);
const voltage = computed(() =>
  exhausted.value
    ? 2.35
    : Math.max(2.36, 4.35 - spentVoltage.value - 0.085 * throttle.value),
);
const jammed = ref(false);
let loopOrigin: number | null = null;
let lossTimer = 0;
let sampledProgress = 0,
  sampledAt = 0,
  timer = 0,
  frame = 0,
  previous = 0,
  visible = false;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function advance() {
  clearTimeout(timer);
  if (!visible || document.hidden || reduced() || exhausted.value) return;
  const now = performance.now();
  const seconds = previous ? (now - previous) / 1000 : 0;
  previous = now;
  // Integrate the decaying scroll impulse over real time, including slow animation frames.
  const decay = Math.exp(-seconds / 0.85);
  const effort = throttle.value * 0.85 * (1 - decay);
  throttle.value *= decay;
  time.value += seconds;
  spentVoltage.value = Math.min(
    2,
    spentVoltage.value + 0.009 * seconds + 0.009 * effort,
  );
  const ripple =
    8 * (Math.cos((time.value - seconds) / 8) - Math.cos(time.value / 8));
  usedCharge.value += (2.1 * seconds + 5.8 * effort + 0.22 * ripple) / 3.6;
  // Integrate ground speed into the local north/east displacement in metres.
  const distance = (14 * seconds + 37 * effort + 0.8 * ripple) / 3.6;
  const course = (heading.value * Math.PI) / 180;
  north.value += distance * Math.cos(course);
  east.value += distance * Math.sin(course);
  phase.value =
    time.value < 1.3
      ? 1
      : time.value < 2.6
        ? 2
        : time.value < 3.45
          ? 3
          : time.value < 5.5
            ? 4
            : 5;
  if (loopOrigin !== null || exhausted.value) scroll();
  if (!exhausted.value) timer = window.setTimeout(advance, 150);
}
function position(box: DOMRect) {
  return Math.max(
    0,
    Math.min(1, -box.top / Math.max(1, box.height - innerHeight)),
  );
}
function inView(box: DOMRect) {
  return box.top < innerHeight * 0.38 && box.bottom > innerHeight * 0.36;
}
function flightProgress(progress: number) {
  return loopOrigin === null
    ? progress
    : Math.max(0, Math.min(1, time.value / 32 + progress - loopOrigin));
}
function cancelReplay() {
  clearTimeout(lossTimer);
  lossTimer = 0;
}
function replayAfterLoss() {
  lossTimer = 0;
  const box = chapter.value?.getBoundingClientRect();
  if (!box || !inView(box) || document.hidden || reduced()) return;
  const anchor = position(box);
  if (!exhausted.value && flightProgress(anchor) < 0.949) return;
  loopOrigin = anchor;
  resetFlight();
}
function measure() {
  frame = 0;
  if (!chapter.value || !surface.value) return;
  const box = chapter.value.getBoundingClientRect(),
    h = innerHeight;
  const inside = inView(box);
  if (inside !== visible) {
    visible = inside;
    previous = 0;
    advance();
  }
  const progress = position(box);
  const now = performance.now();
  if (
    inside &&
    sampledAt &&
    !reduced() &&
    !exhausted.value &&
    progress !== sampledProgress
  ) {
    const seconds = Math.max(0.016, Math.min(0.15, (now - sampledAt) / 1000));
    const screens =
      Math.abs(progress - sampledProgress) * Math.max(0, box.height / h - 1);
    const target = Math.min(1, screens / seconds / 2.2);
    advance();
    throttle.value +=
      (target - throttle.value) * (1 - Math.exp(-seconds / 0.08));
  }
  sampledAt = inside ? now : 0;
  sampledProgress = progress;
  const p = flightProgress(progress);
  const strength = Math.min(1, Math.max(0, (p - 0.24) / 0.71));
  jammed.value = !reduced() && p >= 0.949;
  const canReplay =
    inside &&
    !document.hidden &&
    !reduced() &&
    (jammed.value || exhausted.value);
  if (canReplay && !lossTimer) {
    lossTimer = window.setTimeout(replayAfterLoss, 1100);
  } else if (!canReplay) {
    cancelReplay();
  }
  const exit = jammed.value ? 1 : strength * strength * (3 - 2 * strength);
  const approach = Math.min(1, Math.max(0, box.top / h));
  const style = surface.value.style;
  const imageIn = Math.max(0, Math.min(1, (0.65 - approach) / 0.49));
  style.setProperty(
    '--signal-image',
    String(reduced() ? 1 : imageIn * (1 - exit ** 2)),
  );

  style.setProperty('--drift', (reduced() ? 0 : (p - 0.45) * 23) + 'svh');
  style.setProperty('--tilt', (reduced() ? 0 : (p - 0.45) * 8) + 'deg');
  style.setProperty(
    '--bands',
    String(reduced() ? 0 : Math.sin(exit * Math.PI) * 0.42),
  );
  style.setProperty('--zoom', String(reduced() ? 1 : 1.05 + 0.12 * p));
  style.setProperty('--dropout', String(reduced() ? 0 : exit ** 2));
  style.setProperty('--hud-opacity', String(reduced() ? 1 : 1 - exit ** 3));
}
function look(event: PointerEvent) {
  if (!surface.value || reduced() || event.pointerType !== 'mouse') return;
  const rect = surface.value.getBoundingClientRect();
  surface.value.style.setProperty(
    '--look',
    ((event.clientX - rect.left) / rect.width - 0.5) * 16 + 'vw',
  );
  surface.value.style.setProperty(
    '--look-y',
    ((event.clientY - rect.top) / rect.height - 0.5) * 11 + 'svh',
  );
}
function centreView() {
  surface.value?.style.removeProperty('--look');
  surface.value?.style.removeProperty('--look-y');
}
function scroll() {
  if (!frame) frame = requestAnimationFrame(measure);
}
function visibility() {
  if (document.hidden) cancelReplay();
  scroll();
  previous = 0;
  advance();
}
function reset() {
  loopOrigin = null;
  resetFlight();
}
function resetFlight() {
  cancelReplay();
  hover.value = null;
  sampledAt = sampledProgress = previous = phase.value = 0;
  throttle.value = spentVoltage.value = usedCharge.value = time.value = 0;
  north.value = east.value = 0;
  centreView();
  advance();
  measure();
}
onMounted(() => {
  measure();
  window.addEventListener('scroll', scroll, { passive: true });
  window.addEventListener('resize', scroll);
  window.addEventListener('tour-restart', reset);
  document.addEventListener('visibilitychange', visibility);
});
onBeforeUnmount(() => {
  clearTimeout(lossTimer);
  clearTimeout(timer);
  cancelAnimationFrame(frame);
  window.removeEventListener('scroll', scroll);
  window.removeEventListener('resize', scroll);
  window.removeEventListener('tour-restart', reset);
  document.removeEventListener('visibilitychange', visibility);
});
const { surface, noteAt, place } = usePointerNote();
const base = import.meta.env.BASE_URL + 'media/study/';
function reading(field: (typeof fields)[number]) {
  if (!time.value) return field.value;
  const t = time.value;
  const wave = Math.sin(t / 8);
  switch (field.id) {
    case 'time':
      return [Math.floor(t / 60), Math.floor(t) % 60]
        .map((n) => String(n).padStart(2, '0'))
        .join(':');
    case 'voltage':
      return voltage.value.toFixed(2) + ' V';
    case 'current':
      return (2.1 + 5.8 * throttle.value + 0.22 * wave).toFixed(1) + ' A';
    case 'charge':
      return Math.round(usedCharge.value) + ' mAh';
    case 'rpm':
      return (
        Math.round((9200 + 5100 * throttle.value + 260 * wave) / 10) * 10 +
        ' RPM'
      );
    case 'link':
      return 'LQ ' + Math.round(98 + 2 * Math.cos(t / 9)) + '%';
    case 'altitude':
      return Math.round(12 + 3 * Math.sin(t / 17)) + ' m';
    case 'speed':
      return Math.round(14 + 37 * throttle.value + 0.8 * wave) + ' km/h';
    case 'compass':
      return (Math.round((360 + heading.value) % 360) % 360) + '°';
    case 'position':
      return (
        (48 + north.value / 111_200).toFixed(4) +
        '° N · ' +
        (16 + east.value / (111_200 * Math.cos((48 * Math.PI) / 180))).toFixed(
          4,
        ) +
        '° E'
      );
  }
}
function inspect(i: number) {
  choose(i);
  hover.value = null;
  modal.value?.show();
}
const { selected, choose, ready } = useStudySelection(fields, 'field');
const hover = ref<number | null>(null);
// Clearing per button would pass through empty and double the note.
function leaveHud(event: FocusEvent) {
  const group = event.currentTarget as HTMLElement;
  if (!group.contains(event.relatedTarget as Node | null)) hover.value = null;
}
const shown = computed(() =>
  hover.value === null || jammed.value || exhausted.value
    ? null
    : fields[hover.value],
);
</script>
<template>
  <section ref="chapter" id="display" data-stop class="goggle-chapter">
    <div
      ref="surface"
      :aria-label="
        locale === 'uk'
          ? 'Телеметрія на екрані окулярів'
          : 'Telemetry in the FPV goggles'
      "
      @keydown.esc="hover = null"
      :data-phase="phase"
      :data-exhausted="exhausted"
      :data-lost="jammed || exhausted"
      tabindex="-1"
      class="goggle-view"
      @pointermove="look"
      @pointerleave="centreView"
    >
      <GoggleLandscape />
      <div
        class="video-noise"
        :style="{ backgroundImage: `url(${base}video-grain.png)` }"
        aria-hidden="true"
      ></div>
      <div
        class="osd-hud"
        :inert="jammed || exhausted"
        @pointerleave="hover = null"
        @focusout="leaveHud"
      >
        <div class="osd-status">
          {{ voltage <= 3.48 ? 'LOW BATTERY' : phase === 1 ? 'ARMED' : '' }}
        </div>
        <button
          v-for="(field, i) in fields"
          :key="field.id"
          :class="'hud-' + field.id"
          :disabled="!ready"
          :aria-label="field[locale] + ' · ' + reading(field)"
          :aria-pressed="selected === i"
          @pointerenter="
            hover = i;
            place($event);
          "
          @pointermove="place"
          @focus="
            hover = i;
            place($event);
          "
          @click="inspect(i)"
          :aria-describedby="
            shown?.id === field.id ? 'osd-note-' + field.id : undefined
          "
        >
          <template v-if="field.id === 'compass'"
            ><span class="compass-tape" aria-hidden="true"
              ><span
                class="bearing-scale"
                :style="{
                  transform: 'translateX(' + (-heading / 90) * 100 + '%)',
                }"
                ><i>NW</i><i>N</i><i>NE</i></span
              ></span
            ><span class="bearing-value">{{ reading(field) }}</span></template
          >
          <template v-else>
            <Icon
              v-if="field.id === 'voltage'"
              name="battery"
              class="osd-battery"
            />
            <span
              v-else-if="fieldMarks[field.id]"
              class="osd-icon"
              aria-hidden="true"
              >{{ fieldMarks[field.id] }}</span
            >
            {{ reading(field) }}
          </template>
        </button>
        <div class="horizon-tick" aria-hidden="true"><i></i>○<i></i></div>
      </div>
      <Transition name="note-fade" mode="out-in"
        ><div
          v-if="shown"
          :key="shown.id"
          :id="'osd-note-' + shown.id"
          class="osd-note cursor-note"
          :style="noteAt"
          role="tooltip"
        >
          <b>{{ shown[locale] }}</b>
          <p>{{ shown.text[locale] }}</p>
        </div>
      </Transition>
      <StudyNote
        ref="modal"
        :title="fields[selected][locale]"
        :body="fields[selected].text[locale]"
        :locale="locale"
        article="video/osd"
      />
    </div>
  </section>
</template>
