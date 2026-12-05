<script setup lang="ts">
import Icon from '../ui/Icon.vue';
import LinkArrow from '../ui/LinkArrow.vue';
import type { IconName } from '../ui/paths';

defineProps<{
  href: string;
  icon: IconName;
  titleText: string;
  caption: string;
  detail?: string;
  heading?: boolean;
}>();
</script>

<template>
  <a class="chapter-link" :href="href">
    <div class="route-title">
      <Icon :name="icon" />
      <component :is="heading ? 'h2' : 'strong'">{{ titleText }}</component>
    </div>
    <p v-if="detail">{{ detail }}</p>
    <small
      ><span>{{ caption }}</span
      ><LinkArrow /><slot
    /></small>
  </a>
</template>
<style scoped>
.chapter-link {
  position: relative;
  display: grid;
  width: 100%;
  gap: var(--chapter-gap, clamp(0.85rem, 2.4svh, 1.6rem));
  padding-block: 0.32rem;
}
.route-title,
small {
  display: flex;
  gap: var(--chapter-icon-gap, 0.65rem);
  align-items: baseline;
}
.route-title svg {
  flex: none;
  align-self: flex-start;
  width: var(--chapter-icon, clamp(1.75rem, 2.25vw, 2.25rem));
  height: auto;
  margin-top: 0.02em;
  color: var(--muted);
}
:is(h2, strong) {
  font: 700 var(--chapter-title, clamp(1.22rem, 2vw, 1.68rem))/1.2
    var(--font-display);
}
p {
  color: var(--muted);
  font-size: 1rem;
  line-height: 1.55;
}
small {
  align-items: center;
  gap: 0.45rem;
  color: var(--accent);
  font: var(--chapter-caption, 0.85rem)/1.5 var(--font-mono);
}
:is(h2, strong, small) {
  transition: color var(--ui-motion);
}
a:is(:hover, :focus-visible) :is(h2, strong) {
  color: var(--accent);
}
a:is(:hover, :focus-visible) small {
  color: color-mix(in srgb, var(--accent) 65%, var(--ink));
}
</style>
