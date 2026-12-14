<template>
  <section
    class="relative isolate flex min-h-[calc(100dvh-4.25rem)] flex-col justify-end overflow-hidden pb-6 pt-20 md:min-h-[calc(100dvh-4.5rem)] md:pb-8 md:pt-24"
  >
    <!-- Full-viewport atmospheric background (escapes main max-width) -->
    <div
      class="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-screen -translate-x-1/2"
      aria-hidden="true"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_38%,rgb(91_61_143_/_0.22),transparent_72%)]"
      />
      <HomeDrawingScene />
    </div>

    <div class="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
      <div class="max-w-xl">
        <p class="eyebrow mb-4 text-gold">
          {{ t('identity.titles') }}
        </p>

        <h1
          class="font-display text-[clamp(3.75rem,13vw,7.25rem)] leading-[0.9] tracking-[0.1em] text-parchment-warm"
        >
          <span class="text-gold-glow">{{ identity.name }}</span>
        </h1>

        <p class="mt-5 max-w-md font-display text-xl italic leading-snug text-lavender md:text-2xl">
          {{ t('identity.motto') }}
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <NuxtLink
            to="/workshop"
            class="inline-flex items-center justify-center border border-gold/50 bg-gold/15 px-5 py-2.5 font-sans text-sm font-medium tracking-wide text-gold-bright no-underline transition duration-300 ease-realm hover:border-gold-bright hover:bg-gold/25 hover:shadow-gold-glow"
          >
            {{ t('home.exploreWork') }}
          </NuxtLink>
          <NuxtLink
            to="/character"
            class="inline-flex items-center justify-center border border-lavender/30 bg-transparent px-5 py-2.5 font-sans text-sm tracking-wide text-lavender no-underline transition duration-300 ease-realm hover:border-lavender/60 hover:text-parchment"
          >
            {{ t('home.meetCharacter') }}
          </NuxtLink>
        </div>
      </div>

      <div class="flex w-full flex-col gap-3 sm:max-w-xs sm:justify-self-end lg:pb-1">
        <HomeStatusFocus />
        <HomeNowPlaying />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { identity } from '~/utils/realms'

const { t } = useI18n()
</script>
