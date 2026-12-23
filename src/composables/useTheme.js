import { onMounted, ref } from 'vue'

export function useTheme() {
  const theme = ref('light')

  onMounted(() => {
    try {
      theme.value = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    } catch {
      // A browser may block storage while still allowing theme changes.
    }
    document.documentElement.dataset.theme = theme.value
  })

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme.value
    try {
      localStorage.setItem('theme', theme.value)
    } catch {
      // Keep the current theme when it cannot be saved.
    }
  }

  return { theme, toggleTheme }
}
