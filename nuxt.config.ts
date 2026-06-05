// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: {
    enabled: true
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/supabase',
    '@nuxtjs/color-mode'
  ],

  runtimeConfig: {
    public: {
      supabaseUrl:
        process.env.SUPABASE_URL,

      supabaseKey:
        process.env.SUPABASE_KEY
    }
  },

  supabase: {
    redirect: false
  }
})