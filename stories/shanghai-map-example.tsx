import { useMemo, useRef, useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import {
  GeoSceneMap, MapNavigationControls, MapToolbar,
  type GeoSceneMapConfig, type GeoSceneMapHandle, type MapViewMode,
} from '../src/index.js';

import { CityToolbarExample } from './city-toolbar-example.js';
import { shanghaiCityScene } from './shanghai-city-scene.js';
const landmarks = [
  { longitude: 121.4998, latitude: 31.2397 }, // 东方明珠
  { longitude: 121.5057, latitude: 31.2336 }, // 上海中心
  { longitude: 121.4907, latitude: 31.2400 }, // 外滩
];

export function ShanghaiMap({ city = true }: { city?: boolean } = {}) {
  const map = useRef<GeoSceneMapHandle>(null);
  const [mode, setMode] = useState<MapViewMode>('3d');
  const [showPoints, setShowPoints] = useState(true);
  const [ready, setReady] = useState(false);
  const [reset, setReset] = useState(0);
  const config = useMemo<GeoSceneMapConfig>(() => ({
    ...(city ? shanghaiCityScene : {
      center: shanghaiCityScene.center,
      zoom: 14,
      tileLayerUrl: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer',
    }),
    points: showPoints ? landmarks : [],
  }), [city, showPoints]);

  return (
    <div className="relative h-[65vh] min-h-96 w-full overflow-hidden rounded-lg border border-border">
      <GeoSceneMap key={reset} ref={map} config={config} mode={mode} onReadyChange={setReady} label="上海黄浦江地图" />
      {city && <div className="absolute inset-x-3 bottom-6 z-10 flex justify-center"><CityToolbarExample disabled={!ready} /></div>}
      <MapToolbar className="absolute start-3 top-3" disabled={!ready} actions={[
        { id: 'points', label: '地标', icon: <MapPin />, pressed: showPoints, onClick: () => setShowPoints(value => !value) },
        { id: 'reset', label: '回到初始视角', icon: <Navigation />, onClick: () => setReset(value => value + 1) },
      ]} />
      <MapNavigationControls
        className="absolute end-3 top-3"
        disabled={!ready}
        viewMode={mode}
        onViewModeChange={setMode}
        onZoomIn={() => map.current?.zoomBy(1)}
        onZoomOut={() => map.current?.zoomBy(-1)}
        onRotate={() => map.current?.rotateBy(30)}
      />
    </div>
  );
}
