<template>
  <div class="grid gap-12 py-6 md:py-10 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-14">
    <aside class="flex flex-col gap-6 lg:sticky lg:top-6 lg:self-start">
      <CharacterPortrait class="mx-auto w-full max-w-[19rem]" />

      <section class="panel-parchment p-5" aria-labelledby="resume-heading">
        <h2
          id="resume-heading"
          class="font-mono text-micro uppercase tracking-[0.16em] text-ink-soft"
        >
          Quick résumé
        </h2>
        <p class="mt-2 font-display text-heading text-ink">
          Full-stack Developer
        </p>
        <ul class="mt-3 flex flex-wrap gap-1.5">
          <li
            v-for="tech in profile.coreStack"
            :key="tech"
            class="rounded-sm border border-gold-dim/40 px-2 py-0.5 font-mono text-micro text-ink-soft"
          >
            {{ tech }}
          </li>
        </ul>

        <div class="mt-5 flex flex-col gap-2">
          <a
            v-if="profile.cvUrl"
            :href="profile.cvUrl"
            download
            class="inline-flex items-center justify-center gap-2 border border-ink/80 bg-ink px-4 py-2 text-sm font-medium text-parchment-warm no-underline transition duration-300 ease-realm hover:bg-ink-soft"
          >
            <Download class="size-4" :stroke-width="1.8" aria-hidden="true" />
            Download CV
          </a>
          <p
            v-else
            class="inline-flex items-center justify-center gap-2 border border-dashed border-ink/30 px-4 py-2 text-sm text-ink-soft"
          >
            <FileText class="size-4" :stroke-width="1.8" aria-hidden="true" />
            CV PDF coming soon
          </p>
          <a
            :href="identity.github"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 border border-ink/25 px-4 py-2 text-sm text-ink no-underline transition duration-300 ease-realm hover:border-ink/60"
          >
            GitHub
            <ArrowUpRight class="size-4" :stroke-width="1.8" aria-hidden="true" />
          </a>
        </div>
      </section>
    </aside>

    <div class="flex min-w-0 flex-col gap-16">
      <header>
        <p class="eyebrow mb-3 text-gold">
          Character
        </p>
        <h1
          class="font-display text-[clamp(3rem,9vw,5.5rem)] leading-[0.95] tracking-[0.08em] text-gold-glow"
        >
          {{ identity.name }}
        </h1>
        <p class="mt-3 font-mono text-caption uppercase tracking-[0.16em] text-lavender">
          {{ identity.titles }}
        </p>
        <p class="mt-6 max-w-2xl font-display text-2xl italic leading-snug text-parchment">
          {{ profile.lore }}
        </p>
        <p class="mt-4 max-w-2xl text-body text-lavender">
          {{ profile.summary }}
        </p>

        <div class="chip-obsidian mt-8 inline-flex items-center gap-3 rounded-md px-4 py-3">
          <span
            class="size-2 rounded-full bg-online shadow-[0_0_10px_var(--color-online)] animate-pulse-glow"
            aria-hidden="true"
          />
          <p class="text-sm text-parchment">
            <span class="font-mono text-micro uppercase tracking-[0.14em] text-lavender-muted">
              {{ currentFocus.mode }} ·
            </span>
            {{ currentFocus.title }}
          </p>
        </div>
      </header>

      <section aria-labelledby="attributes-heading">
        <SharedSectionHeading
          id="attributes-heading"
          eyebrow="Attributes"
          title="What the character is made of"
        />
        <div class="grid gap-4 md:grid-cols-2">
          <CharacterAttributeCard
            v-for="attribute in attributes"
            :key="attribute.id"
            :attribute="attribute"
          />
        </div>
      </section>

      <section aria-labelledby="skills-heading">
        <SharedSectionHeading
          id="skills-heading"
          eyebrow="Skills"
          title="Technologies"
        />
        <CharacterSkillGroups />
      </section>

      <section aria-labelledby="experience-heading">
        <SharedSectionHeading
          id="experience-heading"
          eyebrow="Experience"
          title="The path so far"
        />
        <CharacterExperience />
      </section>

      <section aria-labelledby="interests-heading">
        <SharedSectionHeading
          id="interests-heading"
          eyebrow="Interests"
          title="Beyond the code"
        />
        <CharacterInterests />
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowUpRight, Download, FileText } from '@lucide/vue'
import { attributes, profile } from '~/data/character'
import { currentFocus, identity } from '~/utils/realms'

useSeoMeta({
  title: 'Character · RYAM',
  description: profile.summary,
})
</script>
