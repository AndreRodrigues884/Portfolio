import { ref } from 'vue'

// Light is the default. The choice is saved per browser; index.html applies it
// before the first paint so there is no flash of the wrong theme.
const STORAGE_KEY = 'theme'
const isDark = ref(document.documentElement.classList.contains('dark'))

function apply(dark) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  try { localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
}

export function useTheme() {
  return { isDark, toggle: () => apply(!isDark.value) }
}
