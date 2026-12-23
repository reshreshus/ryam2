export function useResumePdf() {
  const pending = ref(false)
  const error = ref(false)
  const { locale } = useI18n()

  async function download() {
    if (!import.meta.client || pending.value) return
    pending.value = true
    error.value = false
    try {
      const { downloadResumePdf } = await import('~/utils/resumePdf')
      await downloadResumePdf(locale.value)
    }
    catch {
      error.value = true
    }
    finally {
      pending.value = false
    }
  }

  return { pending, error, download }
}
