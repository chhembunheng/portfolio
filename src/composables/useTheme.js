import { onMounted, ref } from 'vue'

export function useTheme() {
  const theme = ref('light')

  onMounted(() => {
    try {
      theme.value = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    } catch {
      // A browser may block storage while still allowing theme changes.
    }
    applyTheme()
  })

  function applyTheme() {
    const root = document.documentElement
    root.dataset.theme = theme.value

    const canvasColor = getComputedStyle(root).getPropertyValue('--canvas').trim()
    if (canvasColor) {
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', canvasColor)
    }
  }

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme()
    try {
      localStorage.setItem('theme', theme.value)
    } catch {
      // Keep the current theme when it cannot be saved.
    }
  }

  return { theme, toggleTheme }
}
