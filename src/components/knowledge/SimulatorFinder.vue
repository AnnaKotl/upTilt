<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { goals, choices, military } from '../../data/simulator-guide';
import { accessLabels } from '../../data/simulators';
import { pageUrl, type Locale } from '../../lib/i18n';
import Icon from '../ui/Icon.vue';
import LinkArrow from '../ui/LinkArrow.vue';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const i = uk ? 0 : 1;
const platform = ref('');
const goal = ref('');
const id = ref('');
const playing = ref(false);
const options = computed(() =>
  [...choices, military].filter(
    (item) =>
      (!platform.value || item.platforms.some((p) => p === platform.value)) &&
      (!goal.value || item.goals.some((g) => g === goal.value)),
  ),
);
const current = computed(
  () => options.value.find((x) => x.id === id.value) ?? options.value[0],
);
const video = computed(() => current.value?.previews.find((p) => p.youtube));
watch([platform, goal, id], () => {
  playing.value = false;
});
</script>
<template>
  <section class="reading-note" id="finder" data-finder>
    <h2 class="section-title">
      {{ uk ? 'Який симулятор спробувати?' : 'Which simulator should I try?' }}
    </h2>
    <div class="my-5 flex flex-wrap gap-4">
      <label class="text-muted grid flex-1 gap-2 font-mono text-xs"
        >{{ uk ? 'Операційна система' : 'Operating system' }}
        <select
          v-model="platform"
          class="border-line bg-surface text-ink min-h-11 border-b text-sm"
        >
          <option value="">{{ uk ? 'Усі ОС' : 'All systems' }}</option>
          <option v-for="p in ['Windows', 'macOS', 'Linux']" :key="p">
            {{ p }}
          </option>
        </select></label
      >
      <label class="text-muted grid flex-1 gap-2 font-mono text-xs"
        >{{ uk ? 'Мета' : 'Goal' }}
        <select
          v-model="goal"
          class="border-line bg-surface text-ink min-h-11 border-b text-sm"
        >
          <option value="">{{ uk ? 'Усі варіанти' : 'All options' }}</option>
          <option v-for="(name, key) in goals" :key :value="key">
            {{ name[i] }}
          </option>
        </select></label
      >
    </div>
    <div
      v-if="current"
      class="grid items-start gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
      <div class="flex flex-col">
        <button
          v-for="item in options"
          :key="item.id"
          :aria-pressed="current.id === item.id"
          class="border-line text-muted hover:text-ink aria-pressed:text-accent min-h-11 cursor-pointer border-b py-2 text-left text-sm font-semibold transition-colors"
          @click="id = item.id"
        >
          {{ item.name }}
        </button>
      </div>
      <div aria-live="polite" class="min-w-0">
        <h3 class="font-display text-xl">{{ current.name }}</h3>
        <small class="text-muted font-mono"
          >{{ current.platforms.join(' / ') }} ·
          {{ accessLabels[current.access][locale] }}</small
        >
        <p class="text-base!">{{ current.note[i] }}</p>
        <div
          class="text-accent mb-3 flex flex-wrap gap-x-4 font-mono text-xs leading-6"
        >
          <a
            :href="current.links[0].url"
            target="_blank"
            rel="noopener noreferrer"
            class="underline underline-offset-4"
            >{{
              current.recent
                ? 'Steam · ' +
                  current.recent[0] +
                  '% (' +
                  current.recent[1] +
                  ')'
                : current.id === 'freerider'
                  ? 'itch.io · 4.6/5 (287)'
                  : 'VelociDrone'
            }}
            <LinkArrow external
          /></a>
          <a
            v-if="current.id === 'velocidrone'"
            href="https://www.velocidrone.com/features"
            target="_blank"
            rel="noopener noreferrer"
            >{{ uk ? 'Аеродинаміка' : 'Aerodynamics' }} <LinkArrow external
          /></a>
          <a
            v-if="current.id !== 'ufds'"
            :href="
              pageUrl(locale, 'knowledge/simulators/catalog') + '#' + current.id
            "
            >{{ uk ? 'У каталозі' : 'In catalog' }} <LinkArrow
          /></a>
        </div>
        <div
          v-if="video"
          class="bg-panel relative aspect-video overflow-hidden rounded-lg"
        >
          <iframe
            v-if="playing"
            :key="video.youtube"
            class="size-full"
            :title="current.name"
            :src="
              'https://www.youtube-nocookie.com/embed/' +
              video.youtube +
              '?autoplay=1'
            "
            referrerpolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowfullscreen
          ></iframe>
          <button
            v-else
            type="button"
            class="grid size-full cursor-pointer place-items-center"
            :aria-label="
              (uk ? 'Відтворити тут' : 'Play here') + ' · ' + current.name
            "
            @click="playing = true"
          >
            <img
              loading="lazy"
              class="absolute inset-0 size-full object-cover opacity-70 transition-opacity hover:opacity-100"
              :src="video.image"
              alt=""
            />
            <span class="bg-surface text-accent relative rounded-full p-4"
              ><Icon name="play"
            /></span>
          </button>
        </div>
        <a
          v-if="video"
          class="text-muted hover:text-accent inline-flex min-h-11 items-center text-sm"
          :href="video.url"
          target="_blank"
          rel="noopener noreferrer"
          >{{ video.caption[locale] }} · YouTube <LinkArrow external
        /></a>
      </div>
    </div>
    <p v-else role="status">
      {{
        uk
          ? 'У добірці немає збігу. Зміни мету або ОС.'
          : 'No match in this selection. Change the goal or OS.'
      }}
    </p>
    <p class="text-xs! leading-5!">
      {{
        uk
          ? 'Станом на 29.12.2026. Steam показує частку позитивних відгуків за попередні 30 днів, у дужках — кількість відгуків. Для itch.io наведено загальну оцінку. Вони стосуються всієї гри. Функції й моделі фізики описані за даними розробників. Перед купівлею звір вимоги до системи й пульта.'
          : 'Snapshot on 29 Dec 2026. Steam shows the share of positive reviews over the previous 30 days, with review counts in brackets. The itch.io score is all-time. Ratings cover the entire game. Features and flight models come from developer descriptions. Check system and controller requirements before purchase.'
      }}
    </p>
  </section>
</template>
