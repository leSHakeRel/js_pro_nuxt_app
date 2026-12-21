// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css', '~/assets/css/variables.css'],
  experimental: {
    // Не используем app manifest; отключение убирает зависимость dev-сервера
    // от файла .nuxt/manifest/meta/<buildId>.json (иначе возможны
    // "Failed to resolve import '#app-manifest'" при пересборке .nuxt).
    appManifest: false
  },
  nitro: {
    // Vercel выставляет VERCEL=1 во время сборки; локально оставляем
    // стандартный node-вывод, чтобы `npm run preview` работал с .output.
    preset: process.env.VERCEL ? 'vercel' : 'node-server'
  }
})