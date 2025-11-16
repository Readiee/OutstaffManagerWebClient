import type { Preview } from '@storybook/vue3';
import '@/assets/css/vars.css';
import '@/assets/css/main.css';
import 'primeicons/primeicons.css';

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
