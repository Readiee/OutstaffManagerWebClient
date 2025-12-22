import type { Config } from 'tailwindcss';
import primeui from 'tailwindcss-primeui';

export default <Config>{
  darkMode: 'selector',
  theme: {
    extend: {
    }
  },
  plugins: [
    primeui
  ]
}