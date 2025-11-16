import { defineNuxtConfig } from 'nuxt/config'
import tailwindcss from '@tailwindcss/vite'
import Aura from '@primeuix/themes/aura'

export default defineNuxtConfig({
	devtools: { enabled: true },
	css: [
		'@/assets/css/vars.css',
		'@/assets/css/main.css',
		'primeicons/primeicons.css'
	],
	modules: [
		'@pinia/nuxt',
		'@primevue/nuxt-module'
	],
	vite: {
		plugins: [
			tailwindcss()
		]
	},
	build: {
		transpile: ['primevue']
	},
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
