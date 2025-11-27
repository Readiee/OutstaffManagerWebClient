import { defineNuxtConfig } from 'nuxt/config'
import tailwindcss from '@tailwindcss/vite'
import { MyPreset } from './app/primevue-preset'
import path from 'path';
import svgLoader from 'vite-svg-loader'

export default defineNuxtConfig({
	alias: {
		'@app': path.resolve(__dirname, 'app'),
		'@pages': path.resolve(__dirname, 'pages'),
		'@widgets': path.resolve(__dirname, 'widgets'),
		'@features': path.resolve(__dirname, 'features'),
		'@entities': path.resolve(__dirname, 'entities'),
		'@shared': path.resolve(__dirname, 'shared'),
		'@assets': path.resolve(__dirname, 'app/assets'),
	},
	srcDir: 'app',
	dir: {
		pages: 'routes',
		layouts: 'layouts',
		assets: 'assets',
		public: '../public'
	},
	components: [
		{
			path: path.resolve(__dirname, 'shared/ui'),
			extensions: ['.vue'],
		},
	],
	devtools: { enabled: true },
	css: [
		'@assets/css/vars.css',
		'@assets/css/main.css',
		'primeicons/primeicons.css'
	],
	modules: [
		'@pinia/nuxt',
		'@primevue/nuxt-module'
	],
	vite: {
		plugins: [
			tailwindcss(),
			svgLoader()
		]
	},
	build: {
		transpile: ['primevue']
	},
	compatibilityDate: '2025-07-15',
	postcss: {
		plugins: {
			'postcss-import': {},
			autoprefixer: {}
		}
	},
	primevue: {
		options: {
			ripple: true,
			theme: {
				preset: MyPreset,
				options: {
					prefix: 'p',
					darkModeSelector: 'system',
					cssLayer: false
				}
			},
			pt: {
				Card: {
					root: {
						class: 'border border-surface-200 dark:border-surface-700'
					}
				}
			}
		}
	}
})
