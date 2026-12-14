<template>
  <div class="flex items-center gap-3 text-lavender-muted sm:gap-4">
    <div class="flex items-center gap-2">
      <span
        class="size-2 rounded-full bg-online shadow-[0_0_10px_var(--color-online)] animate-pulse-glow"
        aria-hidden="true"
      />
      <span class="font-mono text-micro uppercase tracking-[0.14em] text-online">
        {{ t('status.online') }}
      </span>
    </div>

    <!-- <time
      class="hidden min-w-[2.6rem] font-mono text-micro tracking-[0.12em] sm:inline"
      :datetime="iso"
    >
      {{ clock }}
    </time> -->

    <LayoutLocaleSwitcher />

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
