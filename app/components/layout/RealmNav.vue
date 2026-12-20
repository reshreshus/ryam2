<template>
  <nav
    class="border-t border-violet/30 bg-midnight/90 md:bg-midnight/70 md:backdrop-blur-md"
    :aria-label="t('nav.realms')"
  >
    <ul
      class="mx-auto flex w-full max-w-6xl items-stretch gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none] md:justify-between md:gap-2 md:px-6 md:py-3"
    >
      <li
        v-for="realm in realms"
        :key="realm.id"
        class="min-w-[4.75rem] flex-1 md:min-w-0"
      >
        <NuxtLink
          :to="realm.to"
          class="group flex h-full flex-col items-center justify-center gap-1 rounded-lg px-2 py-2 text-center text-lavender-muted no-underline transition duration-300 ease-realm hover:bg-indigo/40 hover:text-parchment md:px-3"
          :class="isActive(realm.to) && '!text-gold-bright bg-indigo/35'"
        >
          <component
            :is="realm.icon"
            class="size-4 transition duration-300 ease-realm group-hover:scale-110 md:size-[1.15rem]"
            :stroke-width="1.6"
            aria-hidden="true"
          />
          <span class="font-sans text-[0.7rem] font-medium tracking-wide md:text-caption">
            {{ t(`nav.${realm.id}.label`) }}
          </span>
          <span class="hidden font-mono text-[0.6rem] uppercase tracking-[0.12em] text-lavender-muted/80 md:block">
            {{ t(`nav.${realm.id}.blurb`) }}
          </span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { realms } from '~/utils/realms'

const { t } = useI18n()
const isActive = useRealmActive()
</script>
