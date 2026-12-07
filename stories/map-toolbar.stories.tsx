/// <reference types="vite/client" />

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MapToolbar } from '../src/index.js';
import { CityToolbarExample } from './city-toolbar-example.js';
import cityToolbarSource from './city-toolbar-example.tsx?raw';

function Example() {
  const [visible, setVisible] = useState(true);
  return (
    <div>
      <MapToolbar actions={[{
        id: 'legend',
        label: '图例',
        pressed: visible,
        onClick: () => setVisible(value => !value),
      }]} />
      {visible && <aside aria-label="图例">蓝色圆点表示地标</aside>}
    </div>
  );
}

export default {
  id: 'maps-map-toolbar',
  title: 'Maps/MapToolbar',
  component: MapToolbar,
  tags: ['autodocs'],
} satisfies Meta<typeof MapToolbar>;

export const Default: StoryObj = { name: '图例开关', render: Example };

export const City: StoryObj = {
  name: '业务组合示例 · 城市地图',
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        code: "import '@xizhi/design/styles.css';\n\n" +
          cityToolbarSource.replace("'../src/index.js'", "'@xizhi/design'"),
      },
    },
  },
  render: () => <div className="flex min-h-[min(62vh,34rem)] items-end p-3"><CityToolbarExample /></div>,
};
