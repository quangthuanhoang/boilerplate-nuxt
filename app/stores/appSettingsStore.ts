import { defineStore } from 'pinia'

export type ThemeMode = 'light' | 'dark'

interface AppSettingsState {
  theme: ThemeMode
  isMenuCollapsed: boolean
  collapseSideBar: boolean
  hydrated: boolean
}

const STORAGE_KEY = 'boilerplate:settings'

export const useAppSettingsStore = defineStore('appSettingsStore', {
  state: (): AppSettingsState => ({
    theme: 'light',
    isMenuCollapsed: false,
    collapseSideBar: true,
    hydrated: false,
  }),
  getters: {
    isDarkMode: state => state.theme === 'dark',
  },
  actions: {
    hydrate() {
      if (!import.meta.client || this.hydrated) return

      const cachedSettings = localStorage.getItem(STORAGE_KEY)
      if (cachedSettings) {
        try {
          const parsed: Partial<AppSettingsState> = JSON.parse(cachedSettings)
          if (parsed.theme) this.theme = parsed.theme
          if (typeof parsed.isMenuCollapsed === 'boolean') this.isMenuCollapsed = parsed.isMenuCollapsed
          if (typeof parsed.collapseSideBar === 'boolean') this.collapseSideBar = parsed.collapseSideBar
        } catch (error) {
          console.warn('Failed to parse cached settings', error)
        }
      }

      this.hydrated = true
    },
    persist() {
      if (!import.meta.client) return
      const payload = {
        theme: this.theme,
        isMenuCollapsed: this.isMenuCollapsed,
        collapseSideBar: this.collapseSideBar,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    },
    setTheme(mode: ThemeMode) {
      this.theme = mode
      this.persist()
    },
    toggleTheme() {
      this.setTheme(this.theme === 'light' ? 'dark' : 'light')
    },
    setMenuCollapsed(value: boolean) {
      this.isMenuCollapsed = value
      this.persist()
    },
    toggleMenuCollapse() {
      this.setMenuCollapsed(!this.isMenuCollapsed)
    },
    setCollapseSideBar(value: boolean) {
      this.collapseSideBar = value
      this.persist()
    },
  },
})
