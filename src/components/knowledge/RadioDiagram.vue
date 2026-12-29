<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { environments } from '../../data/radio-study';
import { pageUrl, type Locale } from '../../lib/i18n';
import { terrainMask } from '../../lib/radio-terrain';
import RadioNotes from './RadioNotes.vue';
import { radioSignal } from '../../lib/radio-signal';
import { useDemonstration } from '../../lib/useDemonstration';
import SignalPath from './SignalPath.vue';

const { locale, lesson } = defineProps<{ locale: Locale; lesson: string }>();
const uk = locale === 'uk';
const language = uk ? 0 : 1;
// Each transition changes only one variable, including the last step back to the first.
const channels = lesson === 'channels';
const surroundings = lesson === 'surroundings';
const { surface, frame, inspecting, running } = useDemonstration(
  channels ? 2 : surroundings ? 4 : 8,
  6500,
);
const video = computed(
  () => !surroundings && [1, 2, 5, 6].includes(frame.value),
);
const environment = computed(
  () => environments[surroundings ? frame.value : Math.floor(frame.value / 2)],
);
const signal = computed(() => radioSignal(video.value, environment.value.id));

const masks = ref<string[]>([]);
onMounted(() => {
  masks.value = [terrainMask(false), terrainMask(true)];
});
</script>
<template>
  <figure
    :aria-label="environment.name[language]"
    ref="surface"
    data-layered
    class="my-6"
  >
    <div class="landscape text-accent relative isolate">
      <div class="terrain absolute inset-0" aria-hidden="true">
        <div
          v-for="(mask, i) in masks"
          :key="i"
          class="bg-accent absolute inset-0 transition-opacity duration-700"
          :style="{
            maskImage: mask,
            maskSize: '100% 100%',
            opacity: (environment.id === 'hill') === (i === 1) ? 1 : 0,
          }"
        ></div>
      </div>
      <div class="absolute inset-0" data-instrument>
        <Transition name="signal">
          <SignalPath :key="frame" :signal :running />
        </Transition>
      </div>
      <RadioNotes :locale :signal @inspect="inspecting = $event" />
    </div>
    <figcaption
      class="text-muted grid text-sm leading-6 sm:text-base"
      @focusin="inspecting = true"
      @focusout="inspecting = false"
    >
      <div
        v-for="item in environments"
        :key="item.id"
        class="col-start-1 row-start-1 transition-opacity duration-500"
        :aria-hidden="item.id !== environment.id"
        :inert="item.id !== environment.id"
        :class="{ 'opacity-0': item.id !== environment.id }"
      >
        <b class="text-ink">{{
          video
            ? uk
              ? 'Камера → окуляри.'
              : 'Camera → goggles.'
            : uk
              ? 'Пульт → коптер.'
              : 'Radio → quad.'
        }}</b>
        {{ item.note[language] }}
        <a
          v-if="item.id === 'clear'"
          class="text-accent underline decoration-dotted underline-offset-4"
          :href="pageUrl(locale, 'knowledge/radio/antennas')"
          >{{
            uk
              ? 'Як антена впливає на сигнал?'
              : 'How does the antenna affect the signal?'
          }}</a
        >
        <a
          v-else
          class="text-accent underline decoration-dotted underline-offset-4"
          :href="
            pageUrl(
              locale,
              'knowledge/radio/' +
                (lesson === 'surroundings'
                  ? 'waves/reflection'
                  : 'surroundings'),
            )
          "
          >{{ uk ? 'Чому так?' : 'Why?' }}</a
        >
      </div>
    </figcaption>
  </figure>
</template>
<style scoped>
.landscape {
  aspect-ratio: 760/328;
  margin-inline: -5%;
}
.terrain {
  transition: filter var(--ui-motion);
  mask-image:
    linear-gradient(90deg, transparent, black 10%, black 90%, transparent),
    linear-gradient(0deg, transparent, black 24%);
  mask-composite: intersect;
}
.signal-enter-active,
.signal-leave-active {
  transition: opacity 0.6s;
}
.signal-enter-from,
.signal-leave-to {
  opacity: 0;
}
@media (max-width: 600px) {
  .landscape {
    aspect-ratio: 760/385;
  }
}
</style>

<style>
.landscape :is(.fronts, .route, .sight, .barrier) {
  transition: filter var(--ui-motion);
}
.landscape:has(.waves[aria-describedby]) .fronts,
.landscape:has(:is(.commands, .video, .diffraction)[aria-describedby]) .route,
.landscape:has(.shadow[aria-describedby]) .sight,
.landscape:has(:is(.wall, .second)[aria-describedby]) .barrier {
  filter: drop-shadow(0 0 3px currentColor);
}
.landscape:has(:is(.ground, .hill)[aria-describedby]) .terrain {
  filter: contrast(1.25);
}
</style>
