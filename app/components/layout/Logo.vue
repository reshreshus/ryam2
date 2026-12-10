<template>
  <NuxtLink
    to="/"
    class="group inline-flex items-center gap-3 text-parchment no-underline"
    :aria-label="compact ? 'RYAM home' : undefined"
  >
    <span
      class="grid size-10 place-items-center rounded-md border border-gold/45 bg-indigo-deep/85 text-gold-bright shadow-gold-glow transition duration-500 ease-realm group-hover:border-gold-bright/80 group-hover:shadow-[0_0_28px_rgb(201_161_74_/_0.4)]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" class="size-5" fill="none">
        <path
          d="M16 3.5 28 26.5H4L16 3.5Z"
          stroke="currentColor"
          stroke-width="1.4"
          stroke-linejoin="round"
        />
        <circle cx="16" cy="18.5" r="3.2" stroke="currentColor" stroke-width="1.2" />
        <circle cx="16" cy="18.5" r="1.1" fill="currentColor" />
      </svg>
    </span>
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
