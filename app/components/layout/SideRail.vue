<template>
  <aside
    class="pointer-events-none fixed top-1/2 left-3 z-20 hidden -translate-y-1/2 lg:block"
    aria-label="Realm shortcuts"
  >
    <ul
      class="pointer-events-auto flex flex-col gap-2 rounded-panel border border-violet/35 bg-indigo-deep/55 p-2 backdrop-blur-md"
    >
      <li v-for="realm in realms" :key="realm.id">
        <NuxtLink
          :to="realm.to"
          class="grid size-10 place-items-center rounded-md text-lavender-muted transition duration-300 ease-realm hover:bg-indigo/60 hover:text-gold-bright"
          active-class="!text-gold-bright bg-indigo/50 shadow-violet-glow"
          :title="realm.label"
          :aria-label="realm.label"
        >
          <component
            :is="realm.icon"
            class="size-4"
            :stroke-width="1.6"
            aria-hidden="true"
          />
        </NuxtLink>
      </li>
    </ul>
  </aside>
</template>

<script setup lang="ts">
import { realms } from '~/utils/realms'
</script>
