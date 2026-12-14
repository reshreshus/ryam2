<template>
  <aside
    class="chip-obsidian flex w-full items-center gap-3 px-4 py-3"
    :aria-label="t('nowPlaying.label')"
  >
    <button
      type="button"
      class="grid size-9 shrink-0 place-items-center rounded-full border border-gold/40 text-gold-bright transition duration-300 ease-realm hover:bg-gold/15"
      :aria-label="playing ? t('common.pause') : t('common.play')"
      @click="playing = !playing"
    >
      <Pause v-if="playing" class="size-4" :stroke-width="1.8" />
      <Play v-else class="size-4 translate-x-px" :stroke-width="1.8" />
    </button>

    <div class="min-w-0 flex-1">
      <p class="font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted">
        {{ t('nowPlaying.label') }}
      </p>
      <p class="truncate font-display text-lg text-parchment-warm">
        {{ nowPlaying.title }}
      </p>
      <p class="truncate text-caption text-lavender">
        {{ nowPlaying.artist }}
      </p>
    </div>

    <div class="hidden items-end gap-0.5 pr-1 sm:flex" aria-hidden="true">
      <span
        v-for="bar in 4"
        :key="bar"
        class="w-0.5 rounded-full bg-gold/70"
        :class="playing ? 'animate-pulse-glow' : 'opacity-40'"
        :style="{ height: `${8 + bar * 3}px`, animationDelay: `${bar * 120}ms` }"
      />
    </div>
  </aside>
</template>

<script setup lang="ts">
import { Pause, Play } from '@lucide/vue'
import { nowPlaying } from '~/utils/realms'

const { t } = useI18n()
const playing = ref(false)
</script>
