<template>
  <NuxtLink
    :to="project.path"
    class="panel-obsidian group flex h-full flex-col gap-4 p-6 text-parchment no-underline transition duration-500 ease-realm hover:border-gold/45 hover:shadow-violet-glow"
    :class="featured && 'md:p-8'"
  >
    <div class="flex items-center justify-between gap-3">
      <WorkshopProjectStatus :status="project.status" />
      <span
        v-if="featured"
        class="font-mono text-micro uppercase tracking-[0.14em] text-gold"
      >{{ t('common.featured') }}</span>
    </div>

    <div>
      <h2
        class="font-display text-parchment-warm transition duration-500 ease-realm group-hover:text-gold-bright"
        :class="featured ? 'text-display' : 'text-title'"
      >
        {{ project.title }}
      </h2>
      <p class="mt-1 font-display text-lg italic text-lavender">
        {{ project.tagline }}
      </p>
    </div>

    <p class="max-w-2xl text-sm text-lavender">
      {{ project.description }}
    </p>

    <ul v-if="project.stack.length" class="mt-auto flex flex-wrap gap-1.5 pt-2">
      <li
        v-for="tech in project.stack"
        :key="tech"
        class="rounded-sm border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-micro text-parchment"
      >
        {{ tech }}
      </li>
    </ul>

    <span
      class="inline-flex items-center gap-1 font-mono text-micro uppercase tracking-[0.14em] text-gold transition group-hover:text-gold-bright"
    >
      {{ t('workshop.viewProject') }}
      <ArrowRight class="size-3.5 transition duration-500 ease-realm group-hover:translate-x-1" :stroke-width="1.8" aria-hidden="true" />
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import type { ProjectsCollectionItem } from '@nuxt/content'

defineProps<{
  project: ProjectsCollectionItem
  featured?: boolean
}>()

const { t } = useI18n()
</script>
