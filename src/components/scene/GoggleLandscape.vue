<script setup lang="ts">
const base = import.meta.env.BASE_URL + 'media/study/';
</script>
<template>
  <div class="view-land" aria-hidden="true">
    <picture>
      <source
        media="(min-width: 1000px)"
        type="image/avif"
        :srcset="base + 'forest-lake-wide.avif'"
      />
      <img
        :src="base + 'forest-lake.webp'"
        width="1280"
        height="853"
        loading="lazy"
        decoding="async"
        alt=""
      />
    </picture>
  </div>
  <div class="view-shade"></div>
</template>
<style scoped>
.view-land,
.view-shade {
  position: absolute;
  inset: 0;
  z-index: -1;
}
.view-land img {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: filter 0.75s;
}
.view-shade {
  background: linear-gradient(#12182035, transparent 25% 75%, #10172045);
}
[data-theme='dark'] .view-land img {
  filter: brightness(0.68) saturate(0.82);
}
.view-land {
  inset: -19% -10%;
  transform: perspective(1000px) scale(var(--zoom, 1))
    translate(var(--look, 0px), calc(var(--drift, 0px) + var(--look-y, 0px)))
    rotateX(var(--tilt, 0deg));
  transition: transform 0.18s ease-out;
  opacity: var(--signal-image, 1);
}
@media (orientation: portrait) {
  .view-land img {
    object-position: 77% center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .view-land,
  .view-land img {
    transform: none;
    transition: none;
  }
}
</style>
