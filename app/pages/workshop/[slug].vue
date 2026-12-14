<template>
  <article v-if="project" class="grid gap-12 py-6 md:py-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
    <div class="min-w-0">
      <NuxtLink
        to="/workshop"
        class="inline-flex items-center gap-1.5 font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted no-underline transition hover:text-gold-bright"
      >
        <ArrowLeft class="size-3.5" :stroke-width="1.8" aria-hidden="true" />
        {{ t('workshop.eyebrow') }}
      </NuxtLink>

      <header class="mt-6">
        <WorkshopProjectStatus :status="project.status" />
        <h1 class="mt-3 font-display text-[clamp(3rem,8vw,5rem)] leading-none tracking-[0.04em] text-gold-glow">
          {{ project.title }}
        </h1>
        <p class="mt-3 font-display text-2xl italic text-lavender">
          {{ project.tagline }}
        </p>
      </header>

      <ContentRenderer :value="project" class="prose-realm mt-10 max-w-2xl" />
    </div>

    <aside class="flex flex-col gap-5 lg:sticky lg:top-6 lg:self-start">
      <section class="panel-obsidian p-5" aria-labelledby="stack-heading">
        <h2 id="stack-heading" class="eyebrow mb-3">
          {{ t('workshop.stack') }}
        </h2>
        <ul class="flex flex-wrap gap-1.5">
          <li
            v-for="tech in project.stack"
            :key="tech"
            class="rounded-sm border border-gold/30 bg-gold/10 px-2 py-0.5 font-mono text-micro text-parchment"
          >
            {{ tech }}
          </li>
        </ul>
      </section>

      <SharedRelationList
        :title="t('workshop.relatedChronicles')"
        heading-id="related-articles"
        :items="relatedArticles"
      />

      <section
        v-if="project.knowledge.length"
        class="panel-obsidian p-5"
        aria-labelledby="knowledge-heading"
      >
        <h2 id="knowledge-heading" class="eyebrow mb-3">
          {{ t('workshop.knowledgeThreads') }}
        </h2>
        <ul class="flex flex-wrap gap-1.5">
          <li
            v-for="slug in project.knowledge"
            :key="slug"
            class="rounded-sm border border-dashed border-lavender/35 px-2 py-0.5 font-mono text-micro uppercase tracking-[0.1em] text-lavender"
          >
            {{ slug.replaceAll('-', ' ') }}
          </li>
        </ul>
      </section>

      <div v-if="project.repo || project.demo" class="flex flex-col gap-2">
        <a
          v-if="project.repo"
          :href="project.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 border border-gold/50 bg-gold/15 px-4 py-2 text-sm text-gold-bright no-underline transition duration-300 ease-realm hover:bg-gold/25"
        >
          {{ t('common.source') }}
          <ArrowUpRight class="size-4" :stroke-width="1.8" aria-hidden="true" />
        </a>
        <a
          v-if="project.demo"
          :href="project.demo"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center gap-2 border border-lavender/30 px-4 py-2 text-sm text-lavender no-underline transition duration-300 ease-realm hover:text-parchment"
        >
          {{ t('common.liveDemo') }}
          <ArrowUpRight class="size-4" :stroke-width="1.8" aria-hidden="true" />
        </a>
      </div>
    </aside>
  </article>
</template>

<script setup lang="ts">
import { ArrowLeft, ArrowUpRight } from '@lucide/vue'
import { resolveBySlugs } from '~/utils/content'

const { t } = useI18n()
const route = useRoute()

const { data: project } = await useAsyncData(`project-${route.path}`, () =>
  queryCollection('projects').path(route.path).first(),
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: t('workshop.notFound'), fatal: true })
}

const { data: articles } = await useAsyncData(
  `project-articles-${route.path}`,
  () => queryCollection('articles')
    .where('draft', '=', false)
    .select('path', 'title', 'stem', 'date', 'category')
    .all(),
)

const relatedArticles = computed(() =>
  resolveBySlugs(articles.value, project.value?.articles ?? []),
)

useSeoMeta({
  title: () => `${project.value?.title} · ${t('workshop.eyebrow')} · RYAM`,
  description: () => project.value?.description,
})
</script>
