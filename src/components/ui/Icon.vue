<script setup lang="ts">
import { paths, iconDetails, type IconName } from './paths';
defineProps<{ name: IconName }>();
</script>
<template>
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.55"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      :d="paths[name]"
      :stroke-width="iconDetails[name] ? 1.35 : undefined"
    />
    <path v-if="iconDetails[name]" :d="iconDetails[name]" stroke-width=".85" />
  </svg>
</template>
