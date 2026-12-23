<template>
  <div class="flex items-center gap-2 text-lavender-muted sm:gap-4">
    <div class="flex items-center gap-2">
      <span
        class="size-2 rounded-full bg-online shadow-[0_0_10px_var(--color-online)] animate-pulse-glow"
        aria-hidden="true"
      />
      <span class="hidden font-mono text-micro uppercase tracking-[0.14em] text-online sm:inline">
        {{ t('status.online') }}
      </span>
    </div>

    <!-- <time
      class="hidden min-w-[2.6rem] font-mono text-micro tracking-[0.12em] sm:inline"
      :datetime="iso"
    >
      {{ clock }}
    </time> -->

    <NuxtLink
      to="/resume"
      class="rounded-md p-1.5 text-lavender no-underline transition duration-300 ease-realm hover:bg-indigo/50 hover:text-gold-bright sm:hidden"
      :aria-label="t('common.resume')"
    >
      <FileText class="size-[18px]" :stroke-width="1.7" aria-hidden="true" />
    </NuxtLink>
    <NuxtLink
      to="/resume"
      class="hidden font-mono text-micro uppercase tracking-[0.14em] text-lavender no-underline transition duration-300 ease-realm hover:text-gold-bright sm:inline"
    >
      {{ t('common.resume') }}
    </NuxtLink>

    <LayoutLocaleSwitcher />

    <a
      :href="identity.telegram"
      target="_blank"
      rel="noopener noreferrer"
      class="rounded-md p-1.5 text-lavender transition duration-300 ease-realm hover:bg-indigo/50 hover:text-gold-bright"
      :aria-label="t('common.telegram')"
    >
      <svg viewBox="0 0 24 24" class="size-[18px]" fill="currentColor" aria-hidden="true">
        <path
          d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
        />
      </svg>
    </a>

    <a
      :href="identity.github"
      target="_blank"
      rel="noopener noreferrer"
      class="rounded-md p-1.5 text-lavender transition duration-300 ease-realm hover:bg-indigo/50 hover:text-gold-bright"
      :aria-label="t('common.github')"
    >
      <svg viewBox="0 0 24 24" class="size-[18px]" fill="currentColor" aria-hidden="true">
        <path
          d="M12 2C6.477 2 2 6.586 2 12.253c0 4.537 2.865 8.383 6.839 9.743.5.094.682-.222.682-.493 0-.243-.01-.99-.014-1.796-2.782.62-3.369-1.38-3.369-1.38-.454-1.182-1.11-1.497-1.11-1.497-.908-.638.069-.625.069-.625 1.004.072 1.532 1.06 1.532 1.06.892 1.57 2.341 1.116 2.91.854.091-.666.35-1.117.636-1.373-2.22-.26-4.555-1.14-4.555-5.077 0-1.122.39-2.04 1.029-2.76-.103-.26-.446-1.307.098-2.723 0 0 .84-.276 2.75 1.054A9.3 9.3 0 0 1 12 6.9a9.3 9.3 0 0 1 2.504.347c1.909-1.33 2.748-1.054 2.748-1.054.546 1.416.203 2.463.1 2.723.64.72 1.027 1.638 1.027 2.76 0 3.947-2.339 4.814-4.566 5.069.359.318.679.944.679 1.904 0 1.374-.012 2.482-.012 2.82 0 .273.18.592.688.491C19.138 20.633 22 16.788 22 12.253 22 6.586 17.523 2 12 2Z"
        />
      </svg>
    </a>
  </div>
</template>

<script setup lang="ts">
import { FileText } from '@lucide/vue'
import { identity } from '~/utils/realms'

const { t, locale } = useI18n()

const now = ref<Date | null>(null)
let timer: ReturnType<typeof setInterval> | undefined

const clock = computed(() =>
  now.value
    ? new Intl.DateTimeFormat(locale.value === 'ru' ? 'ru-RU' : 'en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(now.value)
    : '',
)

const iso = computed(() => now.value?.toISOString())

onMounted(() => {
  now.value = new Date()
  timer = setInterval(() => {
    now.value = new Date()
  }, 30_000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>
