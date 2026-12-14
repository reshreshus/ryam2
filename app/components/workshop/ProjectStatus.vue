<template>
  <span
    class="inline-flex items-center gap-1.5 font-mono text-micro uppercase tracking-[0.14em]"
    :class="meta.text"
  >
    <span class="size-1.5 rounded-full" :class="meta.dot" aria-hidden="true" />
    {{ t(`workshop.status.${status}`) }}
  </span>
</template>

<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

const props = defineProps<{
  status: ProjectsCollectionItem['status']
}>()

const { t } = useI18n()

const statusMeta = {
  active: { text: 'text-online', dot: 'bg-online animate-pulse-glow' },
  completed: { text: 'text-gold-bright', dot: 'bg-gold-bright' },
  paused: { text: 'text-lavender', dot: 'bg-lavender' },
  archived: { text: 'text-lavender-muted', dot: 'bg-lavender-muted' },
} as const

const meta = computed(() => statusMeta[props.status])
</script>
