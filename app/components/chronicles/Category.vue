<template>
  <span class="font-mono text-micro uppercase tracking-[0.14em] text-gold">
    {{ t(`chronicles.category.${category}`) }}
  </span>
</template>

<script setup lang="ts">
import type { ArticleCategory } from '~/utils/content'

defineProps<{
  category: ArticleCategory
}>()

const { t } = useI18n()
</script>
