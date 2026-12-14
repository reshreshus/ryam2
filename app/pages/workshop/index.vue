<template>
  <div class="flex flex-col gap-10 py-6 md:py-10">
    <header class="max-w-2xl">
      <p class="eyebrow mb-3 text-gold">
        {{ t('workshop.eyebrow') }}
      </p>
      <h1 class="font-display text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-parchment-warm">
        {{ t('workshop.title') }}
      </h1>
      <p class="mt-4 text-body text-lavender">
        {{ t('workshop.intro') }}
      </p>
    </header>

    <template v-if="projects?.length">
      <WorkshopProjectCard
        v-for="project in featured"
        :key="project.id"
        :project="project"
        featured
      />

      <div v-if="others.length" class="grid gap-5 md:grid-cols-2">
        <WorkshopProjectCard
          v-for="project in others"
          :key="project.id"
          :project="project"
        />
      </div>
    </template>

    <p
      v-else
      class="rounded-panel border border-dashed border-violet/40 px-5 py-6 text-sm text-lavender-muted"
    >
      {{ t('workshop.empty') }}
    </p>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

const { data: projects } = await useAsyncData('workshop-projects', () =>
  queryCollection('projects').all(),
)

const featured = computed(() => projects.value?.filter(p => p.featured) ?? [])
const others = computed(() => projects.value?.filter(p => !p.featured) ?? [])

useSeoMeta({
  title: () => t('workshop.seoTitle'),
  description: () => t('workshop.seoDescription'),
})
</script>
