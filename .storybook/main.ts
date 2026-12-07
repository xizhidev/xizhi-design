import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';
import remarkGfm from 'remark-gfm';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  core: { disableTelemetry: true },
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldExtractValuesFromUnion: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !prop.parent?.fileName.includes('/@types/react/'),
    },
  },
  addons: [
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: { remarkPlugins: [remarkGfm] },
        },
      },
    },
  ],
  framework: {
    name: '@storybook/react-vite',
    options: { builder: { viteConfigPath: 'vite.storybook.config.ts' } },
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      ...(process.env.STORYBOOK_BASE ? { base: process.env.STORYBOOK_BASE } : {}),
      plugins: [tailwindcss()],
    });
  },
};

export default config;
