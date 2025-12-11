import { defineNuxtConfig } from 'nuxt/config'
import tailwindcss from '@tailwindcss/vite'
import { MyPreset, MyPT } from './src/app/primevue-preset'
import path from 'path';
import svgLoader from 'vite-svg-loader'

export default defineNuxtConfig({
    nitro: {
        routeRules: {
            '/api/**': {
                proxy: 'https://dudypool.ru/outstaff/api/**' // TODO: for dev only
            }
        }
    },
	alias: {
		'@app': path.resolve(__dirname, 'src/app'),
		'@pages': path.resolve(__dirname, 'src/pages'),
		'@widgets': path.resolve(__dirname, 'src/widgets'),
		'@features': path.resolve(__dirname, 'src/features'),
		'@entities': path.resolve(__dirname, 'src/entities'),
		'@shared': path.resolve(__dirname, 'src/shared'),
		'@assets': path.resolve(__dirname, 'src/app/assets'),
	},
	srcDir: 'src',
	dir: {
		pages: 'app/routes',
		layouts: 'app/layouts',
		assets: 'app/assets',
        middleware: 'app/middleware',
		public: '../public'
	},
	components: [
		{
			path: path.resolve(__dirname, 'src/shared/ui'),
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
			pt: MyPT
		}
	}
})
