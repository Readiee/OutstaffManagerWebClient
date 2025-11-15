import { defineNuxtModule } from '@nuxt/kit'
import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
	devtools: { enabled: true },
	css: [
		// 'primevue/resources/themes/saga-blue/theme.css',
		// 'primevue/resources/primevue.min.css',
		// 'primeicons/primeicons.css',
		// '@/assets/css/tailwind.css'
		// '@/assets/css/tailwind.css'
	],
	build: {
		transpile: ['primevue']
	},
	modules: [
		// '@nuxtjs/tailwindcss',
		'@pinia/nuxt',
		'@primevue/nuxt-module'
	],
	primevue: {
		autoImport: true,
		options: {
			theme: {
				preset: Aura
			}
		}
	},
	compatibilityDate: "2025-07-15",
})


