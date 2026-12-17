export function useTheme() {
  const theme = useState<'dark' | 'light'>('theme', () => 'dark')
  const ready = useState('theme-ready', () => false)

  function apply(value: 'dark' | 'light') {
    theme.value = value
    if (import.meta.client) {
      document.documentElement.dataset.theme = value
      try {
        localStorage.setItem('theme', value)
      } catch {
        // storage may be unavailable
      }
    }
  }

  function toggle() {
    apply(theme.value === 'dark' ? 'light' : 'dark')
  }

  onMounted(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'light' || saved === 'dark') {
        theme.value = saved
        document.documentElement.dataset.theme = saved
      }
    } catch {
      // ignore
    }
    ready.value = true
  })

  return { theme, ready, toggle, apply }
}
