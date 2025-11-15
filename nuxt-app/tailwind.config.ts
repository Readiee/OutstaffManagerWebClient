import { type Config } from 'tailwindcss'

export default <Config>{
    content: [
        './components/**/*.{vue,js,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './app.vue',
        './plugins/**/*.{js,ts}',
        './nuxt.config.{js,ts}'
    ],
    theme: {
        extend: {},
    },
    plugins: [
        require('tailwindcss-primeui')
    ],
}
