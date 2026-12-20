<template>
  <section
    class="relative isolate flex min-h-[calc(100dvh-4.25rem)] flex-col justify-end overflow-hidden pb-6 pt-20 md:min-h-[calc(100dvh-4.5rem)] md:pb-8 md:pt-24"
  >
    <div
      class="pointer-events-none absolute top-0 left-1/2 z-0 h-full w-screen -translate-x-1/2"
      aria-hidden="true"
    >
      <div
        class="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_38%,rgb(91_61_143_/_0.16),transparent_70%)]"
      />

      <div
        class="absolute top-[-120px] left-[66%] size-[min(96vw,40rem)] -translate-x-1/2 -translate-y-1/4 opacity-28"
        id="triangle"
      >
        <svg viewBox="0 0 400 400" class="size-full text-gold/28">
          <circle cx="200" cy="200" r="148" fill="none" stroke="currentColor" stroke-width="0.6" />
          <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" stroke-width="0.45" />
          <circle cx="200" cy="200" r="88" fill="none" stroke="currentColor" stroke-width="0.35" />
          <path
            d="M200 40 L320 280 H80 Z"
            fill="none"
            stroke="currentColor"
            stroke-width="0.55"
          />
          <g stroke="currentColor" stroke-width="0.4" opacity="0.75">
            <line x1="200" y1="52" x2="200" y2="348" />
            <line x1="52" y1="200" x2="348" y2="200" />
            <line x1="90" y1="90" x2="310" y2="310" />
            <line x1="310" y1="90" x2="90" y2="310" />
          </g>
        </svg>
      </div>

      <HomeCraftTwin v-if="showCraftTwin" class="z-0" />

      <!-- Drawing without upper hands / background lines -->
      <HomeDrawingScene
        class="z-[5]"
        bloom="soft"
        mask="wide"
        :floor-fade="false"
        :exclude="blendOmitLayers"
        :spread-x="blendSpreadX"
        flat-src="/images/drawing/hero-blend.webp"
      />

      <img
        src="/images/character-portrait.webp"
        alt=""
        width="900"
        height="1200"
        class="hero-portrait absolute top-[-8%] left-1/2 z-10 h-[118%] w-auto max-w-none -translate-x-1/2 scale-110 object-cover object-[center_8%] md:h-[122%]"
        decoding="async"
        fetchpriority="high"
      >

      <div
        class="absolute inset-x-0 bottom-0 z-20 h-[55%] bg-gradient-to-t from-void via-void/80 to-transparent"
      />
    </div>

    <div class="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
      <div class="max-w-xl">
        <p class="eyebrow mb-4 text-gold">
          {{ t('identity.titles') }}
        </p>

        <h1 class="m-0">
          <span class="sr-only">{{ identity.name }}</span>
          <picture>
            <source
              media="(min-width: 768px)"
              srcset="/images/drawing/logo-animated.svg"
              type="image/svg+xml"
            >
            <img
              src="/images/drawing/logo-static.svg"
              alt=""
              width="460"
              height="720"
              class="title-mark ml-[5px] h-auto w-[min(42vw,13.5rem)] select-none opacity-80 sm:w-[min(36vw,15rem)] md:w-[16rem]"
              draggable="false"
              decoding="async"
              fetchpriority="high"
            >
          </picture>
        </h1>

        <p class="mt-2 max-w-md font-display text-xl italic leading-snug text-lavender/80 md:sr-only">
          {{ t('identity.motto') }}
        </p>
        <picture class="mt-1 hidden md:block">
          <source
            media="(min-width: 768px)"
            srcset="/images/drawing/text-animated.svg"
            type="image/svg+xml"
          >
          <img
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E"
            alt=""
            width="460"
            height="120"
            class="h-auto w-[min(70%,15.4rem)] select-none opacity-55 sm:w-[16.8rem]"
            draggable="false"
            decoding="async"
          >
        </picture>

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
import { blendOmitLayers, blendSpreadX } from '~/data/drawing'
import { identity } from '~/utils/realms'

const { t } = useI18n()
const showCraftTwin = ref(false)
let desktopQuery: MediaQueryList | null = null

function syncCraftTwin() {
  showCraftTwin.value = desktopQuery?.matches ?? false
}

onMounted(() => {
  desktopQuery = window.matchMedia('(min-width: 768px)')
  syncCraftTwin()
  desktopQuery.addEventListener('change', syncCraftTwin)
})

onBeforeUnmount(() => {
  desktopQuery?.removeEventListener('change', syncCraftTwin)
})
</script>

<style scoped>
.hero-portrait {
  opacity: 0.78;
}

@media (min-width: 768px) {
  .hero-portrait {
    opacity: 0;
    mix-blend-mode: lighten;
    mask-image: radial-gradient(ellipse 50% 54% at 50% 32%, black 42%, rgb(0 0 0 / 0.85) 62%, transparent 78%);
  }
}

@media (min-width: 768px) and (prefers-reduced-motion: reduce) {
  .hero-portrait {
    opacity: 0.84;
  }
}

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .hero-portrait {
    animation: portrait-flicker 1.35s steps(1, end) 180ms both;
  }
}

@keyframes portrait-flicker {
  0% {
    opacity: 0;
  }
  10% {
    opacity: 0.45;
  }
  16% {
    opacity: 0.1;
  }
  26% {
    opacity: 0.7;
  }
  34% {
    opacity: 0.22;
  }
  46% {
    opacity: 0.82;
  }
  56% {
    opacity: 0.4;
  }
  68% {
    opacity: 0.9;
  }
  80% {
    opacity: 0.62;
  }
  100% {
    opacity: 0.84;
  }
}
</style>
