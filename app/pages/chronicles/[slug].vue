<template>
  <article v-if="article" class="grid gap-12 py-6 md:py-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
    <div class="min-w-0">
      <NuxtLink
        to="/chronicles"
        class="inline-flex items-center gap-1.5 font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted no-underline transition hover:text-gold-bright"
      >
        <ArrowLeft class="size-3.5" :stroke-width="1.8" aria-hidden="true" />
        {{ t('chronicles.eyebrow') }}
      </NuxtLink>

      <header class="mt-6 max-w-2xl">
        <div class="flex flex-wrap items-center gap-3">
          <ChroniclesCategory :category="article.category" />
          <time
            class="font-mono text-micro tracking-[0.08em] text-lavender-muted"
            :datetime="article.date"
          >
            {{ formatChronicleDate(article.date, locale) }}
          </time>
        </div>
        <h1 class="mt-3 font-display text-[clamp(2.5rem,7vw,4.25rem)] leading-[1.05] text-gold-glow">
          {{ article.title }}
        </h1>
        <p class="mt-4 text-body text-lavender">
          {{ article.description }}
        </p>
      </header>

      <ContentRenderer :value="article" class="prose-realm mt-10 max-w-2xl" />
    </div>

    <aside class="flex flex-col gap-5 lg:sticky lg:top-6 lg:self-start">
      <section v-if="article.tags.length" class="panel-obsidian p-5" aria-labelledby="tags-heading">
        <h2 id="tags-heading" class="eyebrow mb-3">
          {{ t('chronicles.tags') }}
        </h2>
        <ul class="flex flex-wrap gap-1.5">
          <li
            v-for="tag in article.tags"
            :key="tag"
            class="rounded-sm border border-lavender/30 px-2 py-0.5 font-mono text-micro text-lavender"
          >
            {{ tag }}
          </li>
        </ul>
      </section>

      <SharedRelationList
        :title="t('chronicles.relatedProjects')"
        heading-id="related-projects"
        :items="relatedProjects"
      />

      <section
        v-if="article.knowledge.length"
        class="panel-obsidian p-5"
        aria-labelledby="knowledge-heading"
      >
        <h2 id="knowledge-heading" class="eyebrow mb-3">
          {{ t('chronicles.knowledgeThreads') }}
        </h2>
        <ul class="flex flex-wrap gap-1.5">
          <li
            v-for="slug in article.knowledge"
            :key="slug"
            class="rounded-sm border border-dashed border-lavender/35 px-2 py-0.5 font-mono text-micro uppercase tracking-[0.1em] text-lavender"
          >
            {{ slug.replaceAll('-', ' ') }}
          </li>
        </ul>
      </section>
    </aside>
  </article>
</template>

<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { formatChronicleDate, resolveBySlugs } from '~/utils/content'

const { t, locale } = useI18n()
const route = useRoute()

const { data: article } = await useAsyncData(`article-${route.path}`, () =>
  queryCollection('articles').path(route.path).first(),
)

if (!article.value || article.value.draft) {
  throw createError({ statusCode: 404, statusMessage: t('chronicles.notFound'), fatal: true })
}

const { data: projects } = await useAsyncData(
  `article-projects-${route.path}`,
  () => queryCollection('projects').select('path', 'title', 'stem', 'tagline').all(),
  { watch: [() => article.value?.projects] },
)

const relatedProjects = computed(() =>
  resolveBySlugs(projects.value, article.value?.projects ?? []),
)

useSeoMeta({
  title: () => `${article.value?.title} · ${t('chronicles.eyebrow')} · RYAM`,
  description: () => article.value?.description,
})
</script>
