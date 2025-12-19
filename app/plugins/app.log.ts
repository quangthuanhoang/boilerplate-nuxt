import { defineNuxtPlugin } from '#app'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('vue:error', (err) => {
    const log = {
      level: 'error',
      type: 'app',
      timestamp: new Date().toISOString(),
      message: err.message,
      stack: err.stack,
    }
    console.error(JSON.stringify(log))
  })
})
