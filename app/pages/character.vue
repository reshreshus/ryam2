<template>
  <div class="flex flex-col gap-16 py-4 md:py-8">
    <section
      class="character-hero relative isolate grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(14rem,17.5rem)] lg:items-end lg:gap-3"
    >
      <CharacterPortrait
        class="character-hero__figure order-1 w-[min(100%,11rem)] justify-self-center sm:w-[min(100%,12.5rem)] lg:order-2 lg:w-auto lg:justify-self-end lg:-translate-x-10"
      />

      <header class="relative z-10 order-2 max-w-xl lg:order-1 lg:py-6">
        <p class="eyebrow mb-3 text-gold">
          {{ t('character.eyebrow') }}
        </p>
        <h1
          class="font-display text-[clamp(3rem,9vw,5.5rem)] leading-[0.95] tracking-[0.08em] text-gold-glow"
        >
          {{ identity.name }}
        </h1>
        <p class="mt-3 font-mono text-caption uppercase tracking-[0.16em] text-lavender">
          {{ t('identity.titles') }}
        </p>
        <p class="mt-6 max-w-2xl font-display text-2xl italic leading-snug text-parchment">
          {{ t('character.lore') }}
        </p>
        <p class="mt-4 max-w-2xl text-body text-lavender">
          {{ t('character.summary') }}
        </p>

        <div class="chip-obsidian mt-8 inline-flex items-center gap-3 rounded-md px-4 py-3">
          <span
            class="size-2 rounded-full bg-online shadow-[0_0_10px_var(--color-online)] animate-pulse-glow"
            aria-hidden="true"
          />
          <p class="text-sm text-parchment">
            <span class="font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted">
              {{ t('status.mode') }} ·
            </span>
            {{ t('status.buildingWaifu') }}
          </p>
        </div>

        <div class="mt-8">
          <p class="font-mono text-micro uppercase tracking-[0.16em] text-lavender-muted">
            {{ t('character.quickResume') }}
          </p>
          <p class="mt-2 font-display text-heading text-parchment-warm">
            {{ t('identity.role') }}
          </p>
          <ul class="mt-3 flex flex-wrap gap-1.5">
            <li
              v-for="tech in profile.coreStack"
              :key="tech"
              class="rounded-sm border border-gold-dim/40 px-2 py-0.5 font-mono text-micro text-lavender"
            >
              {{ tech }}
            </li>
          </ul>

          <div class="mt-5 flex flex-wrap gap-2">
            <NuxtLink
              to="/resume"
              class="inline-flex items-center justify-center gap-2 border border-gold/50 bg-gold/15 px-4 py-2 text-sm font-medium text-gold-bright no-underline transition duration-300 ease-realm hover:border-gold-bright hover:bg-gold/25"
            >
              <FileText class="size-4" :stroke-width="1.8" aria-hidden="true" />
              {{ t('character.viewResume') }}
            </NuxtLink>
            <button
              type="button"
              class="inline-flex items-center justify-center gap-2 border border-lavender/30 px-4 py-2 text-sm text-lavender transition duration-300 ease-realm hover:border-lavender/60 hover:text-parchment disabled:cursor-wait disabled:opacity-70"
              :disabled="pending"
              @click="download"
            >
              <Download class="size-4" :stroke-width="1.8" aria-hidden="true" />
              {{ pending ? t('resume.downloading') : t('character.downloadCv') }}
            </button>
            <a
              :href="identity.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 border border-lavender/30 px-4 py-2 text-sm text-lavender no-underline transition duration-300 ease-realm hover:border-lavender/60 hover:text-parchment"
            >
              {{ t('common.github') }}
              <ArrowUpRight class="size-4" :stroke-width="1.8" aria-hidden="true" />
            </a>
          </div>
          <p
            v-if="error"
            class="mt-3 text-sm text-peach"
            role="alert"
          >
            {{ t('resume.downloadError') }}
          </p>
        </div>
      </header>
    </section>

    <div class="flex min-w-0 flex-col gap-16">
      <section aria-labelledby="attributes-heading">
        <SharedSectionHeading
          id="attributes-heading"
          :eyebrow="t('character.attributes.eyebrow')"
          :title="t('character.attributes.title')"
        />
        <div class="grid gap-4 md:grid-cols-2">
          <CharacterAttributeCard
            v-for="attribute in attributes"
            :key="attribute.id"
            :attribute="attribute"
          />
        </div>
      </section>

      <section aria-labelledby="projects-heading">
        <SharedSectionHeading
          id="projects-heading"
          :eyebrow="t('character.projects.eyebrow')"
          :title="t('character.projects.title')"
        />
        <WorkshopSelectedProjects compact />
      </section>

      <section aria-labelledby="skills-heading">
        <SharedSectionHeading
          id="skills-heading"
          :eyebrow="t('character.skills.eyebrow')"
          :title="t('character.skills.title')"
        />
        <CharacterSkillGroups />
      </section>

      <section aria-labelledby="experience-heading">
        <SharedSectionHeading
          id="experience-heading"
          :eyebrow="t('character.experience.eyebrow')"
          :title="t('character.experience.title')"
        />
        <CharacterExperience />
      </section>

      <section aria-labelledby="interests-heading">
        <SharedSectionHeading
          id="interests-heading"
          :eyebrow="t('character.interests.eyebrow')"
          :title="t('character.interests.title')"
        />
        <CharacterInterests />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRight, Download, FileText } from '@lucide/vue'
import { attributes, profile } from '~/data/character'
import { identity } from '~/utils/realms'

const { t } = useI18n()
const { pending, error, download } = useResumePdf()

useSeoMeta({
  title: () => t('character.seoTitle'),
  description: () => t('character.summary'),
})
</script>

<style scoped>
@media (min-width: 1024px) {
  .character-hero__figure :deep(.character-portrait__img) {
    width: auto;
    height: auto;
    max-height: min(calc(100dvh - 16rem), 39.5rem);
    max-width: min(100%, 16.5rem);
    margin-left: auto;
  }
}
</style>
