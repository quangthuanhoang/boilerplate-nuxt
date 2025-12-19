import { storeToRefs } from 'pinia'
import { useAppSettingsStore, type ThemeMode } from '~/stores/appSettingsStore'

export const useThemeState = () => {
  const appSettingsStore = useAppSettingsStore()
  const { theme } = storeToRefs(appSettingsStore)

  appSettingsStore.hydrate()

  return theme
}

export const useToggleTheme = () => {
  const appSettingsStore = useAppSettingsStore()
  const { theme } = storeToRefs(appSettingsStore)

  const setTheme = (mode: ThemeMode) => {
    appSettingsStore.setTheme(mode)
  }

  const toggle = () => {
    appSettingsStore.toggleTheme()
  }

  onBeforeMount(() => {
    appSettingsStore.hydrate()
  })

  return { theme, setTheme, toggle }
}
