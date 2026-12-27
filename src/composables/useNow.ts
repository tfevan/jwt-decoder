import { onScopeDispose, ref, type Ref } from 'vue'

export function useNow(interval = 1000): Ref<number> {
  const now = ref(Date.now())
  const timer = setInterval(() => (now.value = Date.now()), interval)

  onScopeDispose(() => clearInterval(timer))

  return now
}
