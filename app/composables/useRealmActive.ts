export function useRealmActive() {
  const route = useRoute()

  return (to: string) => {
    if (to === '/character' && route.path === '/resume') return true
    return route.path === to || route.path.startsWith(`${to}/`)
  }
}
