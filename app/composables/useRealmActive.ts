export function useRealmActive() {
  const route = useRoute()

  return (to: string) => route.path === to || route.path.startsWith(`${to}/`)
}
