<template>
  <article
    class="panel-obsidian group flex flex-col gap-4 p-5 transition duration-500 ease-realm hover:border-gold/45 hover:shadow-violet-glow"
  >
    <header class="flex items-center gap-3">
      <span
        class="grid size-10 shrink-0 place-items-center rounded-md border border-gold/35 bg-indigo/60 text-gold-bright transition duration-500 ease-realm group-hover:shadow-gold-glow"
        aria-hidden="true"
      >
        <component :is="attribute.icon" class="size-5" :stroke-width="1.5" />
      </span>
      <div>
        <h3 class="font-display text-heading text-parchment-warm">
          {{ attribute.name }}
        </h3>
        <p class="font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted">
          {{ attribute.meaning }}
        </p>
      </div>
    </header>

    <ul class="flex flex-col gap-2 text-sm text-lavender">
      <li
        v-for="item in attribute.evidence"
        :key="item"
        class="flex gap-2.5"
      >
        <span class="mt-2 size-1 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />
        <span>{{ item }}</span>
      </li>
    </ul>

    <footer v-if="attribute.related?.length" class="mt-auto flex flex-wrap gap-2 pt-1">
      <NuxtLink
        v-for="link in attribute.related"
        :key="link.to"
        :to="link.to"
        class="inline-flex items-center gap-1 font-mono text-micro uppercase tracking-[0.12em] text-gold no-underline transition hover:text-gold-bright"
      >
        {{ link.label }}
        <ArrowUpRight class="size-3" :stroke-width="1.8" aria-hidden="true" />
      </NuxtLink>
    </footer>
  </article>
</template>

<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import type { Attribute } from '~/data/character'

defineProps<{
  attribute: Attribute
}>()
</script>
