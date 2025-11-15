import { defineNuxtConfig } from 'nuxt/config'
export default defineNuxtConfig({
	css: [
		'primevue/resources/themes/saga-blue/theme.css',
		'primevue/resources/primevue.min.css',
		'primeicons/primeicons.css',
		'@/assets/css/tailwind.css'
	],
	build: {
		transpile: ['primevue']
	},
	modules: ['@pinia/nuxt']
})
