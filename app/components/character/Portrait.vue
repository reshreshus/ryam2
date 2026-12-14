<template>
  <figure class="relative">
    <div
      class="pointer-events-none absolute -inset-6 rounded-full bg-violet/25 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="relative overflow-hidden rounded-panel border border-gold/40 p-1.5 shadow-[0_0_40px_rgb(91_61_143_/_0.45)]"
    >
      <img
        :src="profile.portrait"
        :alt="t('character.portraitAlt')"
        width="900"
        height="1200"
        class="block h-auto w-full rounded-[0.7rem]"
      >
    </div>
  </figure>
</template>

<script setup lang="ts">
import { profile } from '~/data/character'

const { t } = useI18n()
</script>
