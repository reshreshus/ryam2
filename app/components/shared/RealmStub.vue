<template>
  <section class="py-10 md:py-16">
    <p class="eyebrow text-gold">{{ t('common.realm') }}</p>
    <h1 class="mt-3 font-display text-title text-parchment-warm md:text-display">
      {{ title }}
    </h1>
    <p class="mt-4 max-w-xl text-body text-lavender">
      {{ blurb }}
    </p>
    <NuxtLink
      to="/"
      class="mt-8 inline-flex text-caption text-gold-bright no-underline transition hover:text-gold"
    >
      {{ t('common.returnHome') }}
    </NuxtLink>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  blurb: string
}>()

const { t } = useI18n()
</script>
