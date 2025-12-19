// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},

    modules: [
      '@nuxt/eslint',
      '@nuxt/fonts',
      '@nuxt/hints',
      '@nuxt/test-utils',
      '@nuxt/scripts',
      '@nuxt/image',
      '@pinia/nuxt',
      'nuxt-auth-utils',
      '@nuxtjs/google-fonts'
    ],
    imports: {
        dirs: [
            '~/composables',
            '~/composables/**',
        ],
    },
    postcss: {
        plugins: { '@tailwindcss/postcss': {}, 'autoprefixer': {} },
    },
    fonts: {
        families: [{name: "Inter", provider: 'google'}]
    },
    googleFonts: {
       families: {
           Inter: [300, 400, 500, 600, 700, 900],
       }
    },
    css: ['~/assets/css/main.css'],
    runtimeConfig: {
        apiUrl: '',
    },
    nitro: {
        preset: 'bun',
    },
})
