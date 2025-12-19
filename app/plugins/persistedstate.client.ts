import piniaPluginPersistedState from 'pinia-plugin-persistedstate'

export default defineNuxtPlugin(({ $pinia }) => {
  if ($pinia) {
    $pinia.use(piniaPluginPersistedState)
  }
})