import { computed } from 'vue'
import { useTheme } from 'vuetify'

export function useAppTheme() {
  const theme = useTheme()

  const isDark = computed(() => theme.global.current.value.dark)

  const themeName = computed(() => theme.global.name.value)

  function toggleTheme() {
    const newTheme = theme.global.current.value.dark ? 'light' : 'dark'
    theme.global.name.value = newTheme
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newTheme)
    }
  }

  function setTheme(themeName: 'light' | 'dark') {
    theme.global.name.value = themeName
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', themeName)
    }
  }

  return {
    isDark,
    themeName,
    toggleTheme,
    setTheme,
  }
}
