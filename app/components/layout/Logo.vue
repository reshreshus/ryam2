<template>
  <NuxtLink
    to="/"
    class="group inline-flex items-center gap-3 text-parchment no-underline"
    :aria-label="compact ? 'RYAM home' : undefined"
  >
    <img
      src="~/assets/svg/logo-header.svg"
      alt=""
      class="h-12 w-auto transition duration-500 ease-realm group-hover:drop-shadow-[0_0_12px_rgb(31_155_190_/_0.55)]"
      aria-hidden="true"
    />
    <span
      v-if="!compact"
      class="font-display text-2xl tracking-[0.14em] transition duration-500 ease-realm group-hover:text-gold-bright"
    >
      RYAM
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  compact?: boolean
}>()
</script>
