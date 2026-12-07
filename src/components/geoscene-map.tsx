import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { cn } from '../lib/cn.js';
import { loadGeoSceneModules } from '../lib/geoscene-loader.js';
import { Button } from './button.js';
import type { MapViewMode } from './map-navigation-controls.js';

export interface GeoSceneMapPoint {
  longitude: number;
  latitude: number;
}

export interface GeoSceneMapCamera extends GeoSceneMapPoint {
  heightMeters: number;
  headingDegrees: number;
  tiltDegrees: number;
}

export interface GeoSceneMapSceneLayer {
  url: string;
  renderer?: Record<string, unknown>;
  zOffsetMeters?: number;
}

export interface GeoSceneMapEnvironment {
  weather?:
    | { type: 'sunny' | 'cloudy'; cloudCover?: number }
    | { type: 'rainy'; cloudCover?: number; precipitation?: number }
    | { type: 'snowy'; cloudCover?: number; precipitation?: number; snowCover?: 'enabled' | 'disabled' }
    | { type: 'foggy'; fogStrength?: number };
  lighting?:
    | { type: 'virtual' }
    | { type: 'sun'; date?: Date; directShadowsEnabled?: boolean; ambientOcclusionEnabled?: boolean };
  atmosphereEnabled?: boolean;
  atmosphere?: { quality: 'low' | 'high' };
  starsEnabled?: boolean;
}

export interface GeoSceneMapConfig {
  center: GeoSceneMapPoint;
  zoom: number;
  tileLayerUrl?: string;
  /** Use an operational tile layer when rendering with transparent ground. */
  tileLayerPlacement?: 'basemap' | 'operational';
  /** Scene layers are displayed in 3D mode. */
  sceneLayerUrls?: readonly string[];
  sceneLayers?: readonly GeoSceneMapSceneLayer[];
  camera?: GeoSceneMapCamera;
  groundOpacity?: number;
  /** Environment settings passed to the GeoScene 3D scene view. */
  environment?: GeoSceneMapEnvironment;
  points?: readonly GeoSceneMapPoint[];
}

export interface GeoSceneMapHandle {
  zoomBy(levels: number): void;
  rotateBy(degrees: number): void;
}

export interface GeoSceneMapProps {
  /** Keep the same object while the configuration is unchanged. */
  config: GeoSceneMapConfig;
  mode?: MapViewMode;
  label?: string;
  className?: string;
  onReadyChange?(ready: boolean): void;
}

type SdkObject = new (properties: Record<string, unknown>) => object;
type SdkMap = new (properties: Record<string, unknown>) => { destroy(): void };

interface SceneCamera {
  heading: number;
  clone(): SceneCamera;
}

interface SdkView {
  zoom: number;
  rotation?: number;
  camera?: SceneCamera;
  when(): PromiseLike<unknown>;
  destroy(): void;
}

type ViewConstructor = new (properties: Record<string, unknown>) => SdkView;

export const GeoSceneMap = forwardRef<GeoSceneMapHandle, GeoSceneMapProps>(function GeoSceneMap({
  config, mode = '3d', label = 'GeoScene 地图', className, onReadyChange,
}, ref) {
  const container = useRef<HTMLDivElement>(null);
  const readyView = useRef<SdkView | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    onReadyChange?.(status === 'ready');
  }, [onReadyChange, status]);

  useImperativeHandle(ref, () => ({
    zoomBy(levels) {
      const view = readyView.current;
      if (view && Number.isFinite(levels)) view.zoom = Math.max(0, view.zoom + levels);
    },
    rotateBy(degrees) {
      const view = readyView.current;
      if (!view || !Number.isFinite(degrees)) return;
      if (view.camera) {
        const camera = view.camera.clone();
        camera.heading = (camera.heading + degrees) % 360;
        view.camera = camera;
      } else if (typeof view.rotation === 'number') {
        view.rotation = (view.rotation + degrees) % 360;
      }
    },
  }), []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let disposed = false;
    let view: SdkView | undefined;
    let map: InstanceType<SdkMap> | undefined;
    setStatus('loading');

    function destroyView() {
      readyView.current = null;
      if (view) view.destroy();
      else map?.destroy();
      view = undefined;
      map = undefined;
    }

    async function mountView(container: HTMLDivElement) {
      try {
        const [Map, View, TileLayer, SceneLayer, GraphicsLayer, Graphic] = await loadGeoSceneModules<
          [SdkMap, ViewConstructor, SdkObject, SdkObject, SdkObject, SdkObject]
        >([
          'geoscene/Map',
          mode === '3d' ? 'geoscene/views/SceneView' : 'geoscene/views/MapView',
          'geoscene/layers/TileLayer',
          'geoscene/layers/SceneLayer',
          'geoscene/layers/GraphicsLayer',
          'geoscene/Graphic',
        ]);
        if (disposed) return;

        const tileLayer = config.tileLayerUrl ? new TileLayer({ url: config.tileLayerUrl }) : undefined;
        const baseLayers = tileLayer && config.tileLayerPlacement !== 'operational' ? [tileLayer] : [];
        const layers = mode === '3d'
          ? [
              ...(config.sceneLayerUrls ?? []).map(url => new SceneLayer({ url })),
              ...(config.sceneLayers ?? []).map(({ url, renderer, zOffsetMeters }) => new SceneLayer({
                url,
                ...(renderer && { renderer }),
                ...(zOffsetMeters != null && { transform: { translate: { x: 0, y: 0, z: zOffsetMeters }, rotate: { z: 0 } } }),
              })),
            ]
          : [];
        if (tileLayer && config.tileLayerPlacement === 'operational') layers.unshift(tileLayer);
        if (config.points?.length) {
          const graphics = config.points.map(point => new Graphic({
            geometry: { type: 'point', longitude: point.longitude, latitude: point.latitude },
            symbol: {
              type: 'simple-marker', color: '#087fce', size: 12,
              outline: { color: '#ffffff', width: 2 },
            },
          }));
          layers.push(new GraphicsLayer({ graphics }));
        }

        map = new Map({
          basemap: { baseLayers },
          layers,
          ...(config.groundOpacity != null && { ground: { opacity: config.groundOpacity } }),
        });
        const camera = mode === '3d' ? config.camera : undefined;
        const viewpoint = camera ? {
          camera: {
            position: { longitude: camera.longitude, latitude: camera.latitude, z: camera.heightMeters, spatialReference: { wkid: 4326 } },
            heading: camera.headingDegrees,
            tilt: camera.tiltDegrees,
          },
        } : { center: [config.center.longitude, config.center.latitude], zoom: config.zoom };
        view = new View({
          container, map, ...viewpoint,
          ...(mode === '3d' && config.environment && { environment: config.environment }),
          ui: { components: ['attribution'] },
        });
        await view.when();
        if (disposed) return;
        readyView.current = view;
        setStatus('ready');
      } catch {
        if (disposed) return;
        destroyView();
        setStatus('error');
      }
    }

    void mountView(element);
    return () => {
      disposed = true;
      destroyView();
    };
  }, [attempt, config, mode]);

  return (
    <div role="region" aria-label={label} className={cn('relative h-full min-h-64 w-full overflow-hidden bg-muted', className)}>
      <div ref={container} className="absolute inset-0" />
      {status !== 'ready' && (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-background/90 p-4 text-center text-sm">
          {status === 'loading' ? <span role="status">正在加载地图…</span> : (
            <>
              <span role="alert">地图加载失败。请检查网络连接和渲染环境。</span>
              <Button type="button" variant="outline" onClick={() => setAttempt(current => current + 1)}>重试</Button>
            </>
          )}
        </div>
      )}
    </div>
  );
});
