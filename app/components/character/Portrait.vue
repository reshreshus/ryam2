<template>
  <figure class="character-portrait">
    <div
      class="character-portrait__glow"
      aria-hidden="true"
    />
    <img
      :src="profile.portrait"
      :alt="t('character.portraitAlt')"
      width="270"
      height="719"
      class="character-portrait__img"
      decoding="async"
      fetchpriority="high"
    >
  </figure>
</template>

<script setup lang="ts">
import { profile } from '~/data/character'

const { t } = useI18n()
</script>

<style scoped>
.character-portrait {
  position: relative;
  margin: 0;
}

.character-portrait__glow {
  pointer-events: none;
  position: absolute;
  inset: 12% 8% 6%;
  border-radius: 9999px;
  background: radial-gradient(ellipse at 50% 42%, rgb(91 61 143 / 0.38), transparent 70%);
  filter: blur(28px);
}

.character-portrait__img {
  position: relative;
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  object-fit: contain;
  object-position: center bottom;
}
</style>
