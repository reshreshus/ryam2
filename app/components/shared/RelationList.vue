<template>
  <section v-if="items.length" class="panel-obsidian p-5" :aria-labelledby="headingId">
    <h2 :id="headingId" class="eyebrow mb-3">
      {{ title }}
    </h2>
    <ul class="flex flex-col gap-2">
      <li v-for="item in items" :key="item.path">
        <NuxtLink
          :to="item.path"
          class="group inline-flex max-w-full items-center gap-1.5 text-sm text-lavender no-underline transition hover:text-gold-bright"
        >
          <span class="truncate">{{ item.title }}</span>
          <ArrowUpRight
            class="size-3.5 shrink-0 opacity-60 transition group-hover:opacity-100"
            :stroke-width="1.8"
            aria-hidden="true"
          />
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

defineProps<{
  title: string
  headingId: string
  items: Array<{ path: string, title?: string | null }>
}>()
</script>
