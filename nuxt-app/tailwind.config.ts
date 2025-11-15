import type { Config } from 'tailwindcss'

export default <Config>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './app/**/*.vue',
    './plugins/**/*.{js,ts}',
    './composables/**/*.{js,ts}',
    './.nuxt/**/*.{js,ts,vue}',
    './nuxt.config.{js,ts}'
  ],
  theme: {
    extend: {
      // add custom tokens if you want
    }
  },
  plugins: [
    require('tailwindcss-primeui')
  ]
}
