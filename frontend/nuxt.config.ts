export default defineNuxtConfig({
  compatibilityDate: '2024-01-01',

  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api',
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },

  ssr: true,
})
