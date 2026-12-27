import { onScopeDispose, ref, type Ref } from 'vue'

export function useClipboard(): { copied: Ref<boolean>; copy: (text: string) => Promise<void> } {
  const copied = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  async function copy(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Clipboard access can be denied; leave the button unchanged.
      return
    }

    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 1500)
  }

  onScopeDispose(() => clearTimeout(timer))

  return { copied, copy }
}
