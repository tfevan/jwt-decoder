import { ref, type Ref } from 'vue'
import type { Theme } from '@/types/theme'

export function useTheme(): { theme: Ref<Theme>; toggleTheme: () => void } {
  const theme = ref<Theme>(document.documentElement.classList.contains('dark') ? 'dark' : 'light')

  function toggleTheme(): void {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', theme.value === 'dark')

    try {
      localStorage.setItem('theme', theme.value)
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }

  return { theme, toggleTheme }
}
