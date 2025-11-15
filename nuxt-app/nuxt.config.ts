import { defineNuxtConfig } from 'nuxt/config'
import tailwindcss from '@tailwindcss/vite'
import Aura from '@primeuix/themes/aura'

export default defineNuxtConfig({
	devtools: { enabled: true },

	// Global CSS: include variables first, then main tailwind file, then any icons
	css: [
		'@/assets/css/vars.css',
		'@/assets/css/main.css',

		// PrimeVue theme + core (add these)
		// 'primevue/resources/primevue.min.css',     // primevue core styles

		// icons last so they are available
		'primeicons/primeicons.css'
	],

	modules: [
		'@pinia/nuxt',
		'@primevue/nuxt-module'
		// NOTE: we are NOT using @primevue/nuxt-module here — we'll register PrimeVue in a plugin to have fine control.
	],

	vite: {
		plugins: [
			tailwindcss()
		]
	},

	build: {
		transpile: ['primevue']
	},

	// compatibility date (keep your project-specific date if you need)
	compatibilityDate: '2025-07-15',

	postcss: {
		plugins: {
			'postcss-import': {},
			'@tailwindcss/postcss': {},
			autoprefixer: {}
		}
	},

	primevue: {
		options: {
			ripple: true,
			theme: {
				preset: Aura,
				options: {
					prefix: 'p',
					darkModeSelector: 'system'
				}
			}
		}
	}
})
