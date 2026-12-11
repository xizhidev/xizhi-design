import { resolve } from 'node:path';
import type { StorybookConfig } from '@storybook/react-vite';
import tailwindcss from '@tailwindcss/vite';
import remarkGfm from 'remark-gfm';
import { mergeConfig } from 'vite';
import { exampleSourcePlugin } from './example-source';

const config: StorybookConfig = {
  core: { disableTelemetry: true },
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  staticDirs: ['../public', { from: '../skills', to: '/skills' }],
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
    // Vite can resolve Monaco through the enclosing workspace's node_modules.
    const hoistedCodicon = resolve(
      config.root ?? process.cwd(),
      '../node_modules/monaco-editor/esm/vs/base/browser/ui/codicons/codicon/codicon.ttf',
    );
    return mergeConfig(config, {
      server: { fs: { allow: [config.root ?? process.cwd(), hoistedCodicon] } },
      ...(process.env.STORYBOOK_BASE ? { base: process.env.STORYBOOK_BASE } : {}),
      plugins: [tailwindcss(), exampleSourcePlugin()],
    });
  },
};

export default config;
