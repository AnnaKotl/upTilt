<script setup lang="ts">
import { topics } from '../../data/topics';
import ChapterLink from './ChapterLink.vue';
import { usePageLanguage } from '../../lib/page-language';
import { currentAircraft, type Aircraft } from '../../lib/aircraft';
import { computed, ref, nextTick, onMounted, onBeforeUnmount } from 'vue';
import PartPoster from './PartPoster.vue';
import { parts, matPosition, separateBoards } from '../../data/airframe';
import { useStudySelection } from '../../lib/useStudySelection';
import { pageUrl, type Locale } from '../../lib/i18n';
import StudyNote from './StudyNote.vue';
import { partArticle } from '../../data/study-titles';
const input = defineProps<{ locale: Locale }>();
const locale = usePageLanguage(input.locale);
const anatomy = topics.find((topic) => topic.id === 'anatomy')!;
const { selected, choose, ready } = useStudySelection(parts, 'part');
const hover = ref<number | null>(null),
  dialog = ref<InstanceType<typeof StudyNote>>(),
  opener = ref<HTMLElement>();
const model = ref<Aircraft>('whoop');
function syncModel() {
  model.value = currentAircraft();
}
const settled = ref(false);
let observer: MutationObserver | undefined;
function syncBoard() {
  const stage = document.querySelector<HTMLElement>('[data-story]');
  settled.value = !stage?.dataset.live || stage.dataset.boardReady === 'true';
  if (!settled.value) {
    highlight(null);
    dialog.value?.close();
  }
}
onMounted(() => {
  syncBoard();
  observer = new MutationObserver(syncBoard);
  observer.observe(document.querySelector('[data-story]')!, {
    attributes: true,
    attributeFilter: ['data-live', 'data-board-ready'],
  });
  window.addEventListener('resize', positionDialog);
  syncModel();
  window.addEventListener('aircraft-change', syncModel);
});
onBeforeUnmount(() => {
  observer?.disconnect();
  window.removeEventListener('resize', positionDialog);
  window.removeEventListener('aircraft-change', syncModel);
});
// The 7" counterparts of these parts are a different shape and have their own
// still; everything else reuses the whoop render.
const sevenOwn = new Set(['frame', 'canopy', 'antenna']);
function poster(id: string) {
  return model.value === 'seven' && (sevenOwn.has(id) || separateBoards.has(id))
    ? 'seven-' + id
    : id;
}
function name(part: (typeof parts)[number]) {
  if (model.value === 'seven' && part.id === 'antenna')
    return locale.value === 'uk' ? 'Антени RX / VTX' : 'RX / VTX antennas';
  if (model.value === 'seven' && part.id === 'canopy')
    return locale.value === 'uk' ? 'Верхня пластина' : 'Top plate';
  return part[locale.value];
}
function description(part: (typeof parts)[number]) {
  if (model.value === 'seven') {
    if (part.id === 'frame')
      return locale.value === 'uk'
        ? 'Від центральної пластини до двигунів розходяться чотири карбонові промені.'
        : 'Four carbon fibre arms extend from the centre plate to the motors.';
    if (part.id === 'canopy')
      return locale.value === 'uk'
        ? 'Верхня пластина спирається на чотири стійки. Між пластинами видно камеру й плату.'
        : 'Four standoffs support the top plate. The camera and electronics sit between the plates.';
    if (part.id === 'camera')
      return locale.value === 'uk'
        ? 'Передня камера передає зображення з борту.'
        : 'The camera at the front provides the onboard view.';
    if (part.id === 'antenna')
      return locale.value === 'uk'
        ? 'На схемі видно антени приймача (RX) і відеопередавача (VTX).'
        : 'The diagram shows the antennas for the receiver (RX) and video transmitter (VTX).';
  }
  if (model.value === 'whoop' && part.id === 'board')
    return locale.value === 'uk'
      ? 'У цій моделі на одній платі поєднано польотний контролер, регулятори обертів, радіоприймач і відеопередавач.'
      : 'On this micro quad, a single board houses the flight controller, electronic speed controllers, radio receiver and video transmitter.';
  return part.description[locale.value];
}
function highlight(index: number | null) {
  if (index !== null && !settled.value) return;
  hover.value = index;
  document.querySelector('[data-story]')?.dispatchEvent(
    new CustomEvent('part-focus', {
      detail: index === null ? '' : parts[index].id,
    }),
  );
}
const aliases: Record<string, [string, string]> = {
  propeller: ['Розмовно — проп, пропи', 'Also called a prop'],
  battery: ['Розмовно — акум, батка', 'Also called a battery pack'],
  board: ['Розмовно — польотник, льотнік', 'FC'],
  canopy: ['Розмовно — канопа', ''],
  motor: ['Мотор', ''],
};
const alias = computed(() => {
  const id = parts[selected.value].id;
  if (model.value === 'seven' && id === 'canopy') return;
  return aliases[id]?.[locale.value === 'uk' ? 0 : 1];
});
function positionDialog() {
  const box = dialog.value?.element,
    button = opener.value;
  if (!box?.open || !button) return;
  const rect = button.getBoundingClientRect();
  const cx = rect.left + rect.width / 2,
    cy = rect.top + rect.height / 2;
  const mat = document.querySelector('.bench-mat')?.getBoundingClientRect();
  const bounded =
    mat && document.querySelector('[data-story][data-live]') && mat.width > 0;
  const left = bounded ? Math.max(0, mat.left) : 0;
  const right = bounded ? Math.min(innerWidth, mat.right) : innerWidth;
  const top = bounded ? Math.max(0, mat.top) : 0;
  const bottom = bounded ? Math.min(innerHeight, mat.bottom) : innerHeight;
  const x = Math.max(
    left + 12,
    Math.min(right - box.offsetWidth - 12, cx - box.offsetWidth / 2),
  );
  const y = Math.max(
    top + 12,
    Math.min(bottom - box.offsetHeight - 12, cy - box.offsetHeight / 2),
  );
  box.style.left = x + 'px';
  box.style.top = y + 'px';
  box.style.transformOrigin = cx - x + 'px ' + (cy - y) + 'px';
}
async function open(event: Event, index: number) {
  if (!settled.value) return;
  choose(index);
  opener.value = event.currentTarget as HTMLElement;
  await nextTick();
  dialog.value?.show();
  positionDialog();
}
</script>
<template>
  <section
    id="anatomy"
    data-stop
    :aria-label="anatomy.title[locale]"
    class="anatomy-chapter"
  >
    <div class="board-pin">
      <ChapterLink
        heading
        class="mat-topic"
        :inert="!settled"
        :href="pageUrl(locale, 'knowledge/' + anatomy.id)"
        :icon="anatomy.icon"
        :title-text="anatomy.title[locale]"
        :caption="anatomy.summary[locale]"
      />
      <div class="board-viewport">
        <div class="parts-board">
          <button
            v-for="(part, i) in parts"
            :key="part.id"
            v-show="model === 'seven' || !separateBoards.has(part.id)"
            :style="{
              '--label-offset': 'var(--label-' + part.id + ',7svh)',
              '--part-width': part.width * 91 + '%',
              '--x': matPosition(part, model === 'seven').x * 100 + '%',
              '--y': matPosition(part, model === 'seven').y * 100 + '%',
            }"
            class="board-part"
            :class="{ dim: hover !== null && hover !== i }"
            :disabled="!ready || !settled"
            :data-part="part.id"
            :aria-pressed="selected === i"
            :aria-label="name(part)"
            @pointerenter="highlight(i)"
            @pointerleave="highlight(null)"
            @focus="highlight(i)"
            @blur="highlight(null)"
            @click="open($event, i)"
          >
            <PartPoster
              v-if="model === 'seven' || !separateBoards.has(part.id)"
              class="part-render"
              :name="poster(part.id)"
            />
            <span class="part-label">{{ name(part) }}</span>
          </button>
        </div>
      </div>
    </div>
    <StudyNote
      ref="dialog"
      class="anchored-dialog"
      title-id="part-name"
      :title="name(parts[selected])"
      :body="description(parts[selected])"
      :article="partArticle(parts[selected].id)"
      :locale="locale"
      @closed="opener?.focus({ preventScroll: true })"
    >
      <template #image>
        <PartPoster class="dialog-render" :name="poster(parts[selected].id)" />
      </template>
      <template #alias>
        <small v-if="alias">{{ alias }}</small>
      </template>
    </StudyNote>
  </section>
</template>
<style scoped>
.mat-topic {
  --chapter-icon: 1.45rem;
  --chapter-icon-gap: 0.42rem;
  --chapter-title: var(--chapter-heading-size, clamp(1.12rem, 1.5vw, 1.48rem));
  --chapter-caption: 0.81rem;
  --chapter-gap: 0.48rem;
  width: fit-content;
  transition: opacity var(--ui-motion);
}
.mat-topic[inert] {
  opacity: 0;
}
@media (min-width: 761px) and (min-height: 380px) {
  .mat-topic {
    position: absolute;
    z-index: 2;
    top: 50%;
    left: calc(var(--mat-left) - clamp(0.5rem, 1vw, 1rem));
    width: max-content;
    transform-origin: top left;
    transform: rotate(-90deg) translate(-50%, -100%);
  }
}
@media (min-width: 841px) and (max-width: 1024px) and (min-height: 380px) {
  .mat-topic {
    --chapter-gap: 0.12rem;
    --chapter-title: clamp(1.12rem, 2.2vw, 1.4rem);
    --chapter-icon: 1.25rem;
    padding-block: 0;
    left: calc(var(--mat-left) - 0.35rem);
  }
  .mat-topic :deep(h2),
  .mat-topic :deep(small) {
    line-height: 1;
  }
}
@media (min-width: 761px) and (max-width: 840px) and (min-height: 380px) {
  .board-pin {
    --mat-left: calc(var(--nav-content-start, 5rem) + 4rem);
    padding-left: var(--mat-left);
  }
}
</style>
