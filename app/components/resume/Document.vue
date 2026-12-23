<template>
  <article class="resume-sheet panel-parchment relative overflow-hidden px-5 py-7 sm:px-8 sm:py-10 md:px-12 md:py-12">
    <div class="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" aria-hidden="true" />

    <header class="border-b border-ink/70 pb-6">
      <p class="flex items-center gap-2 font-mono text-micro uppercase tracking-[0.18em] text-ink-soft">
        <span class="size-1.5 rounded-full bg-violet shadow-[0_0_0_4px_rgb(91_61_143_/_0.12)]" aria-hidden="true" />
        {{ t('resume.fileLabel') }}
      </p>

      <div class="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_13.5rem] lg:gap-10">
        <div>
          <p class="font-mono text-micro uppercase tracking-[0.16em] text-violet">
            {{ localize(resumeProfile.role, locale) }}
          </p>
          <h1 class="mt-3 font-display text-[clamp(2.4rem,6vw,4.1rem)] leading-[0.95] tracking-[0.02em] text-ink">
            {{ localize(resumeProfile.headline, locale) }}
            <em class="mt-1 block font-display font-normal italic text-violet">
              {{ localize(resumeProfile.headlineAccent, locale) }}
            </em>
          </h1>
          <p class="mt-5 max-w-xl text-body text-ink-soft">
            {{ localize(resumeProfile.intro, locale) }}
          </p>
        </div>

        <aside class="border-t border-gold-dim/35 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <p class="font-display text-6xl leading-none tracking-[-0.08em] text-violet">
            R.
          </p>
          <p class="mt-3 font-mono text-caption uppercase tracking-[0.12em] text-ink">
            {{ resumeProfile.name }}
            <span class="mt-1 block text-micro tracking-[0.16em] text-ink-soft">
              {{ localize(resumeProfile.caption, locale) }}
            </span>
          </p>
          <div class="my-4 h-px bg-gold-dim/35" />
          <ul class="flex flex-col gap-2">
            <li v-for="contact in resumeContacts" :key="contact.id">
              <a
                :href="contact.href"
                class="font-mono text-micro tracking-[0.04em] text-ink-soft no-underline transition hover:text-violet"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ contact.label }}
              </a>
            </li>
          </ul>
        </aside>
      </div>

      <dl class="mt-8 flex flex-wrap gap-x-7 gap-y-2 font-mono text-micro uppercase tracking-[0.14em] text-ink-soft">
        <div class="flex gap-2">
          <dt>{{ t('resume.profile') }}</dt>
          <dd class="text-ink">01</dd>
        </div>
        <div class="flex gap-2">
          <dt>{{ t('resume.focus') }}</dt>
          <dd class="text-ink">{{ localize(resumeProfile.focus, locale) }}</dd>
        </div>
        <div class="flex gap-2">
          <dt>{{ t('resume.format') }}</dt>
          <dd class="text-ink">{{ localize(resumeProfile.format, locale) }}</dd>
        </div>
      </dl>
    </header>

    <section class="resume-section pt-9" aria-labelledby="resume-projects">
      <ResumeSectionHeading id="resume-projects" index="01" :title="t('resume.selectedProjects')" />
      <WorkshopSelectedProjects />
    </section>

    <section class="resume-section pt-4" aria-labelledby="resume-skills">
      <ResumeSectionHeading id="resume-skills" index="02" :title="t('resume.toolkit')" />
      <dl class="grid gap-x-8 sm:grid-cols-2">
        <div
          v-for="group in resumeSkills"
          :key="group.id"
          class="border-t border-gold-dim/30 py-4"
        >
          <dt class="font-display text-heading text-ink">
            {{ localize(group.name, locale) }}
          </dt>
          <dd class="mt-1 text-sm text-ink-soft">
            {{ localize(group.detail, locale) }}
          </dd>
        </div>
      </dl>
    </section>

    <section class="resume-section max-w-2xl pt-4 pb-8" aria-labelledby="resume-approach">
      <ResumeSectionHeading id="resume-approach" index="03" :title="t('resume.approach')" />
      <p class="text-sm leading-relaxed text-ink-soft">
        {{ localize(resumeProfile.approach, locale) }}
      </p>
    </section>

    <footer class="flex flex-col gap-2 border-t border-ink/70 pt-4 font-mono text-micro uppercase tracking-[0.14em] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
      <span>{{ t('resume.footer') }}</span>
      <span>
        {{ t('resume.updated') }}
        <time class="text-ink" :datetime="resumeMeta.updated">{{ updatedLabel }}</time>
      </span>
    </footer>
  </article>
</template>

<script setup lang="ts">
import { localize } from '~/data/projects'
import { resumeContacts, resumeMeta, resumeProfile, resumeSkills } from '~/data/resume'
import { formatChronicleDate } from '~/utils/content'

const { t, locale } = useI18n()

const updatedLabel = computed(() => formatChronicleDate(resumeMeta.updated, locale.value))
</script>
