<template>
  <div
    class="flex items-center gap-0.5 rounded-md border border-violet/35 bg-indigo-deep/50 p-0.5"
    role="group"
    :aria-label="t('lang.switcher')"
  >
    <button
      v-for="item in localeOptions"
      :key="item.code"
      type="button"
      class="rounded-sm px-2 py-1 font-mono text-micro uppercase tracking-[0.12em] transition duration-300 ease-realm"
      :class="locale === item.code
        ? 'bg-gold/20 text-gold-bright'
        : 'text-lavender-muted hover:text-parchment'"
      :aria-pressed="locale === item.code"
      :disabled="pending === item.code"
      @click="switchTo(item.code)"
    >
      {{ t(`lang.${item.code}`) }}
    </button>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale, t } = useI18n()
const pending = ref<string | null>(null)

const localeOptions = computed(() =>
  locales.value.map((item) => {
    const code = typeof item === 'string' ? item : item.code
    return { code }
  }),
)

async function switchTo(code: string) {
  if (code === locale.value || pending.value) return
  pending.value = code
  try {
    await setLocale(code)
  }
  finally {
    pending.value = null
  }
}
</script>
