// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/ui','nuxt-svgo', '@prisma/nuxt'],
  css: ['~/assets/css/main.css'],
  svgo:{
    autoImportPath: '~/assets/svg/',
    defaultImport: 'component'
  },
  pages: true
})