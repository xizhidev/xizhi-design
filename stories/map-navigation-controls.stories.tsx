import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MapNavigationControls, type MapViewMode } from '../src/index.js';

function Example() {
  const [mode, setMode] = useState<MapViewMode>('2d');
  const [zoom, setZoom] = useState(14);
  return (
    <div className="flex items-center gap-3">
      <MapNavigationControls
        viewMode={mode}
        onViewModeChange={setMode}
        onZoomIn={() => setZoom(value => value + 1)}
        onZoomOut={() => setZoom(value => value - 1)}
      />
      <output>缩放级别 {zoom}</output>
    </div>
  );
}

export default {
  id: 'maps-map-navigation-controls',
  title: 'Maps/MapNavigationControls',
  component: MapNavigationControls,
  tags: ['autodocs'],
} satisfies Meta<typeof MapNavigationControls>;

export const Default: StoryObj = { name: '地图导航', render: Example };
