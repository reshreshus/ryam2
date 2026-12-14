<template>
  <NuxtLink
    :to="article.path"
    class="panel-obsidian group flex h-full flex-col gap-4 p-6 text-parchment no-underline transition duration-500 ease-realm hover:border-gold/45 hover:shadow-violet-glow"
  >
    <div class="flex flex-wrap items-center gap-3">
      <ChroniclesCategory :category="article.category" />
      <time
        class="font-mono text-micro tracking-[0.08em] text-lavender-muted"
        :datetime="article.date"
      >
        {{ formatChronicleDate(article.date, locale) }}
      </time>
    </div>

    <div>
      <h2 class="font-display text-title text-parchment-warm transition duration-500 ease-realm group-hover:text-gold-bright">
        {{ article.title }}
      </h2>
      <p class="mt-2 text-sm text-lavender">
        {{ article.description }}
      </p>
    </div>

    <ul v-if="article.tags.length" class="mt-auto flex flex-wrap gap-1.5 pt-1">
      <li
        v-for="tag in article.tags"
        :key="tag"
        class="rounded-sm border border-lavender/30 px-2 py-0.5 font-mono text-micro text-lavender"
      >
        {{ tag }}
      </li>
    </ul>

    <span
      class="inline-flex items-center gap-1 font-mono text-micro uppercase tracking-[0.14em] text-gold transition group-hover:text-gold-bright"
    >
      {{ t('chronicles.read') }}
      <ArrowRight class="size-3.5 transition duration-500 ease-realm group-hover:translate-x-1" :stroke-width="1.8" aria-hidden="true" />
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import type { ArticlesCollectionItem } from '@nuxt/content'
import { formatChronicleDate } from '~/utils/content'

defineProps<{
  article: ArticlesCollectionItem
}>()

const { t, locale } = useI18n()
</script>
