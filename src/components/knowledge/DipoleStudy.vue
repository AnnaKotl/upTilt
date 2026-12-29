<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Locale } from '../../lib/i18n';
const { locale } = defineProps<{ locale: Locale }>();
const uk = locale === 'uk';
const turned = ref(false);
const ready = ref(false);
onMounted(() => (ready.value = true));
</script>
<template>
  <figure class="my-10">
    <div class="flex flex-wrap items-center gap-5">
      <svg
        class="text-accent w-full max-w-80"
        viewBox="0 0 345 220"
        aria-hidden="true"
      >
        <circle
          cx="125"
          cy="110"
          r="96"
          fill="none"
          stroke="var(--line)"
          stroke-dasharray="2 5"
        />
        <path d="M125 110H315" stroke="var(--muted)" stroke-dasharray="4 5" />
        <g
          data-instrument
          class="transition-transform duration-500"
          style="transform-origin: 125px 110px"
          :class="{ 'rotate-90': turned }"
        >
          <path
            d="M125 110a48 48 0 1 0 96 0a48 48 0 1 0-96 0a48 48 0 1 0-96 0a48 48 0 1 0 96 0"
            stroke="currentColor"
            fill="currentColor"
            fill-opacity=".16"
            stroke-width="1.5"
          />
          <path
            d="M125 66V105M125 115V154"
            stroke="var(--ink)"
            stroke-width="5"
            stroke-linecap="round"
          />
        </g>
        <circle cx="315" cy="110" r="5" fill="currentColor" />
        <text
          x="315"
          y="94"
          text-anchor="middle"
          class="fill-ink font-mono text-xs"
        >
          P
        </text>
      </svg>
      <div class="text-muted grid justify-items-start font-mono text-sm">
        <button
          v-for="(label, i) in uk
            ? ['Вертикально', 'Горизонтально']
            : ['Vertical', 'Horizontal']"
          :key="label"
          :disabled="!ready"
          class="aria-pressed:text-accent min-h-11 cursor-pointer"
          :aria-pressed="turned === !!i"
          @click="turned = !!i"
        >
          {{ label }}
        </button>
      </div>
    </div>
    <figcaption class="text-muted mt-4 text-sm" aria-live="polite">
      {{ uk ? 'Ідеальний короткий диполь.' : 'Ideal short dipole.' }}
      {{
        turned
          ? uk
            ? 'Точка P на осі диполя. У цьому напрямку поле випромінювання нульове.'
            : 'P lies on the dipole axis. The radiated field is zero in this direction.'
          : uk
            ? 'Відстань від центра до контуру показує відносну амплітуду поля. У напрямку точки P вона найбільша.'
            : 'The distance from the centre to the outline represents relative field strength. It reaches its maximum in the direction of P.'
      }}
    </figcaption>
  </figure>
</template>
