<template>
  <div class="realm-bg realm-grain relative min-h-dvh overflow-clip">
    <div
      class="pointer-events-none absolute inset-0 opacity-70 md:animate-drift"
      aria-hidden="true"
    >
      <div
        class="absolute -top-24 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-violet/20 blur-2xl md:blur-3xl"
      />
      <div
        class="absolute right-0 bottom-0 size-[28rem] translate-x-1/4 translate-y-1/4 rounded-full bg-gold/10 blur-2xl md:blur-3xl"
      />
    </div>

    <LayoutSideRail />

    <div class="relative z-10 flex min-h-dvh flex-col">
      <header
        class="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 print:hidden md:px-8 md:py-5"
        :class="isHome && 'absolute inset-x-0 top-0 z-30 bg-transparent'"
      >
        <LayoutLogo />
        <LayoutUtilityBar />
      </header>

      <main
        class="mx-auto w-full max-w-6xl flex-1 px-5 pb-4 md:px-8 lg:pl-20"
        :class="isHome ? 'pt-0' : 'pt-4 md:pt-6'"
      >
        <slot />
      </main>

      <LayoutRealmNav class="sticky bottom-0 z-20 print:hidden" />
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const isHome = computed(() => route.path === '/')
</script>
