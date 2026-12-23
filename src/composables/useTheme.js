import { ref, watchEffect } from 'vue'

const theme = ref(localStorage.getItem('theme') === 'dark' ? 'dark' : 'light')

watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
  localStorage.setItem('theme', theme.value)
})

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggleTheme }
}
