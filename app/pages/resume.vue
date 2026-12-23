<template>
  <div class="resume-page flex flex-col gap-8 py-6 md:py-10">
    <header class="flex flex-col gap-6 print:hidden md:flex-row md:items-end md:justify-between">
      <div class="max-w-2xl">
        <p class="eyebrow mb-3 text-gold">
          {{ t('resume.eyebrow') }}
        </p>
        <h1 class="font-display text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-parchment-warm">
          {{ t('resume.title') }}
        </h1>
        <p class="mt-4 text-body text-lavender">
          {{ t('resume.intro') }}
        </p>
      </div>

      <div class="flex flex-wrap gap-2 print:hidden">
        <button
          type="button"
          class="inline-flex items-center justify-center gap-2 border border-gold/50 bg-gold/15 px-4 py-2 text-sm font-medium text-gold-bright transition duration-300 ease-realm hover:border-gold-bright hover:bg-gold/25 disabled:cursor-wait disabled:opacity-70"
          :disabled="pending"
          @click="download"
        >
          <Download class="size-4" :stroke-width="1.8" aria-hidden="true" />
          {{ pending ? t('resume.downloading') : t('resume.download') }}
        </button>
        <button
          type="button"
          class="inline-flex items-center justify-center gap-2 border border-lavender/30 px-4 py-2 text-sm text-lavender transition duration-300 ease-realm hover:border-lavender/60 hover:text-parchment"
          @click="printResume"
        >
          <Printer class="size-4" :stroke-width="1.8" aria-hidden="true" />
          {{ t('resume.print') }}
        </button>
      </div>
    </header>

    <p
      v-if="error"
      class="print:hidden rounded-panel border border-dashed border-peach/40 px-4 py-3 text-sm text-peach"
      role="alert"
    >
      {{ t('resume.downloadError') }}
    </p>

    <ResumeDocument />
  </div>
</template>

<script setup lang="ts">
import { Download, Printer } from '@lucide/vue'

const { t } = useI18n()
const route = useRoute()
const { pending, error, download } = useResumePdf()

function printResume() {
  if (import.meta.client) window.print()
}

onMounted(() => {
  if (route.query.download === '1') download()
})

useSeoMeta({
  title: () => t('resume.seoTitle'),
  description: () => t('resume.seoDescription'),
})
</script>
