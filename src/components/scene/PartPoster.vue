<script setup lang="ts">
import { isThemed } from '../../data/posters';
defineProps<{ name: string }>();
const base = import.meta.env.BASE_URL + 'media/study/';
</script>
<template>
  <span aria-hidden="true">
    <img
      :class="{ 'night-image': isThemed(name) }"
      :src="base + name + '-dark.webp'"
      loading="lazy"
      alt=""
    />
    <img
      v-if="isThemed(name)"
      class="day-image"
      :src="base + name + '-light.webp'"
      loading="lazy"
      alt=""
    />
  </span>
</template>
