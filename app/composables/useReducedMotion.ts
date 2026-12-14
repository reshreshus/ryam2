export function useReducedMotion() {
  const reduced = ref(false)
  let query: MediaQueryList | null = null

  const onChange = (event: MediaQueryListEvent) => {
    reduced.value = event.matches
  }

  onMounted(() => {
    query = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = query.matches
    query.addEventListener('change', onChange)
  })

  onBeforeUnmount(() => {
    query?.removeEventListener('change', onChange)
  })

  return reduced
}
