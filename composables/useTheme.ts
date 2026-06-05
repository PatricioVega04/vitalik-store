import { useColorMode } from '@vueuse/core'

export const useTheme = () => {
  const mode = useColorMode({
    emitAuto: true,
    storageKey: 'vitalik-theme'
  })

  const toggleTheme = () => {
    mode.value =
      mode.value === 'dark'
        ? 'light'
        : 'dark'
  }

  return {
    mode,
    toggleTheme
  }
}