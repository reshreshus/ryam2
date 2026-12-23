<template>
  <div class="grid gap-5" :class="compact ? 'md:grid-cols-2' : 'gap-8'">
    <article
      v-for="project in selectedProjects"
      :key="project.id"
      class="flex h-full flex-col gap-4"
      :class="compact
        ? 'panel-obsidian p-6'
        : 'border-b border-gold-dim/30 pb-8 last:border-0 last:pb-0'"
    >
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted" :class="!compact && 'text-ink-soft'">
            {{ localize(project.category, locale) }}
          </p>
          <h3
            class="mt-1 font-display leading-none"
            :class="compact ? 'text-title text-parchment-warm' : 'text-[clamp(1.8rem,4vw,2.4rem)] tracking-[0.04em] text-ink'"
          >
            {{ project.name }}
          </h3>
        </div>
        <span
          class="inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-micro uppercase tracking-[0.14em]"
          :class="stageClass(project.stage, compact)"
        >
          <span class="size-1.5 rounded-full" :class="project.stage === 'production' ? 'bg-gold-bright' : 'bg-online animate-pulse-glow'" aria-hidden="true" />
          {{ t(`resume.stage.${project.stage}`) }}
        </span>
      </div>

      <p :class="compact ? 'text-sm text-lavender' : 'max-w-2xl text-body text-ink-soft'">
        {{ localize(project.summary, locale) }}
      </p>

      <p v-if="!compact" class="max-w-2xl text-sm text-ink-soft">
        <span class="font-medium text-ink">{{ t('resume.contribution') }}</span>
        {{ localize(project.contribution, locale) }}
      </p>

      <ul v-if="!compact" class="flex max-w-2xl flex-col gap-2 pl-5 text-sm text-ink-soft marker:text-gold-dim list-disc">
        <li v-for="item in localizeList(project.highlights, locale)" :key="item">
          {{ item }}
        </li>
      </ul>

      <ul class="mt-auto flex flex-wrap gap-1.5">
        <li
          v-for="tech in project.stack"
          :key="tech"
          class="rounded-sm border px-2 py-0.5 font-mono text-micro"
          :class="compact
            ? 'border-gold/30 bg-gold/10 text-parchment'
            : 'border-gold-dim/40 text-ink-soft'"
        >
          {{ tech }}
        </li>
      </ul>

      <div class="flex flex-wrap gap-3">
        <NuxtLink
          v-if="project.workshopPath"
          :to="project.workshopPath"
          class="inline-flex items-center gap-1 font-mono text-micro uppercase tracking-[0.14em] no-underline transition"
          :class="compact ? 'text-gold hover:text-gold-bright' : 'text-violet hover:text-ink'"
        >
          {{ t('resume.viewInWorkshop') }}
          <ArrowRight class="size-3.5" :stroke-width="1.8" aria-hidden="true" />
        </NuxtLink>
        <a
          v-if="project.url"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 font-mono text-micro uppercase tracking-[0.14em] no-underline transition"
          :class="compact ? 'text-lavender hover:text-parchment' : 'text-ink-soft hover:text-ink'"
        >
          {{ t('resume.openProject') }}
          <ArrowUpRight class="size-3.5" :stroke-width="1.8" aria-hidden="true" />
        </a>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, ArrowUpRight } from '@lucide/vue'
import { localize, localizeList, selectedProjects, type ProjectStage } from '~/data/projects'

withDefaults(defineProps<{
  compact?: boolean
}>(), {
  compact: false,
})

const { t, locale } = useI18n()

function stageClass(stage: ProjectStage, compact = false) {
  if (stage === 'production') {
    return compact
      ? 'border-gold/40 text-gold-bright'
      : 'border-gold-dim/50 text-gold-dim'
  }
  return compact
    ? 'border-dashed border-online/50 text-online'
    : 'border-dashed border-violet/40 text-violet'
}
</script>
