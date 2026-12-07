/// <reference types="vite/client" />

import type { Meta, StoryObj } from '@storybook/react';
import { GeoSceneMap } from '../src/index.js';
import { ShanghaiMap } from './shanghai-map-example.js';
import mapSource from './shanghai-map-example.tsx?raw';
import sceneSource from './shanghai-city-scene.ts?raw';
import toolbarSource from './city-toolbar-example.tsx?raw';

const exampleSource = [
  "import '@xizhi/design/styles.css';",
  mapSource.replace(/^import .* from '\.\/(city-toolbar-example|shanghai-city-scene)\.js';\n/gm, ''),
  sceneSource.replace(/^import type .*;\n/, ''),
  toolbarSource.replace("import { useId, useRef, useState, type MouseEvent } from 'react';", "import { useId, type MouseEvent } from 'react';")
    .replace('Button, Input, MapToolbar, Popover', 'Button, Input, Popover')
    .replace('ImagePlus, MapPin, Minus', 'ImagePlus, Minus')
    .replaceAll(/\blandmarks\b/g, 'landmarkNames'),
].join('\n\n').replaceAll("'../src/index.js'", "'@xizhi/design'");

export default {
  id: 'maps-geoscene-map',
  title: 'Maps/GeoScene 地图',
  component: GeoSceneMap,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof GeoSceneMap>;

function sourceFor(city: boolean) {
  return {
    docs: {
      source: {
        language: 'tsx',
        code: `${exampleSource}

export default function App() {
  return <ShanghaiMap city={${city}} />;
}
`,
      },
    },
  };
}

export const Shanghai: StoryObj = {
  name: '城市地图 · 上海黄浦江',
  render: () => <ShanghaiMap city />,
  parameters: sourceFor(true),
};

export const Satellite: StoryObj = {
  name: '公开卫星底图',
  render: () => <ShanghaiMap city={false} />,
  parameters: sourceFor(false),
};
