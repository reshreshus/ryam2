export default defineNuxtPlugin(() => {
  const { $i18n } = useNuxtApp()

  useHead({
    htmlAttrs: {
      lang: () => $i18n.locale.value,
    },
    meta: [
      {
        name: 'description',
        content: () => $i18n.t('meta.siteDescription'),
      },
    ],
  })
})
