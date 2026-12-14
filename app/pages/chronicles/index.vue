<template>
  <div class="flex flex-col gap-10 py-6 md:py-10">
    <header class="max-w-2xl">
      <p class="eyebrow mb-3 text-gold">
        {{ t('chronicles.eyebrow') }}
      </p>
      <h1 class="font-display text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-parchment-warm">
        {{ t('chronicles.title') }}
      </h1>
      <p class="mt-4 text-body text-lavender">
        {{ t('chronicles.intro') }}
      </p>
    </header>

    <div v-if="articles?.length" class="grid gap-5 md:grid-cols-2">
      <ChroniclesArticleCard
        v-for="article in articles"
        :key="article.id"
        :article="article"
      />
    </div>

    <p
      v-else
      class="rounded-panel border border-dashed border-violet/40 px-5 py-6 text-sm text-lavender-muted"
    >
      {{ t('chronicles.empty') }}
    </p>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

const { data: articles } = await useAsyncData('chronicles-articles', () =>
  queryCollection('articles')
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all(),
)

useSeoMeta({
  title: () => t('chronicles.seoTitle'),
  description: () => t('chronicles.seoDescription'),
})
</script>
