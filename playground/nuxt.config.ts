export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['../assets/css/tailwind.css'],
  modules: ['@nuxtjs/tailwindcss', '../modules/design-system'],
  imports: {
    autoImport: true,
  },
  devtools: { enabled: true },
  app: {
    head: {
      title: 'Playground',
      htmlAttrs: {
        lang: 'en',
      },
    },
  },
  typescript: {
    strict: true,
    typeCheck: true,
  },
  tailwindcss: {
    exposeConfig: true,
    viewer: true
  },
})
