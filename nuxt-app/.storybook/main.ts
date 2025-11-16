import type { StorybookConfig } from '@storybook/vue3-vite';

const config: StorybookConfig = {
  stories: [
    "../components/**/*.mdx",
    "../components/**/*.stories.@(js|jsx|ts|tsx|mdx)"
  ],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
  ],

  framework: {
    name: '@storybook/vue3-vite',
    options: {}
  },

  features: {
    interactionsDebugger: true
  }
};

export default config;
