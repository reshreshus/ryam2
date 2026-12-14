<template>
  <div>
    <dl class="grid gap-x-8 gap-y-5 sm:grid-cols-2">
      <div v-for="group in skillGroups" :key="group.id">
        <dt class="eyebrow mb-2">
          {{ t(`character.skillGroups.${group.id}`) }}
        </dt>
        <dd class="flex flex-wrap gap-2">
          <span
            v-for="skill in group.skills"
            :key="skill.name"
            class="inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-caption"
            :class="skill.status === 'core'
              ? 'border-gold/35 bg-gold/10 text-parchment'
              : 'border-dashed border-lavender/35 text-lavender'"
          >
            {{ skill.name }}
            <span
              v-if="skill.status === 'learning'"
              class="text-[0.6rem] uppercase tracking-[0.12em] text-lavender-muted"
            >{{ t('common.learning') }}</span>
          </span>
        </dd>
      </div>
    </dl>
  </div>
</template>

<script setup lang="ts">
import { skillGroups } from '~/data/character'

const { t } = useI18n()
</script>
