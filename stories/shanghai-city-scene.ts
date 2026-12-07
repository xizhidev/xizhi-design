import type { GeoSceneMapConfig } from '../src/index.js';

const shanghai = { longitude: 121.4998, latitude: 31.235 };
const mapServices = 'https://map6.shanghai-map.net:6443/geoscene/rest/services';
const cityServices = 'https://qucity.shanghai-map.net:6443/geoscene/rest/services';

function mesh(color: number[], edgeColor: number[]) {
  return {
    type: 'mesh-3d',
    symbolLayers: [{ type: 'fill', material: { color }, edges: { type: 'solid', color: edgeColor, size: 0.5 } }],
  };
}

const buildingColors = {
  商住: [248, 218, 218, 1],
  商场: [248, 218, 218, 1],
  酒店: [248, 218, 218, 1],
  办公: [210, 232, 245, 1],
  住宅: [255, 255, 255, 0.9],
  学校: [201, 222, 173, 0.9],
  医院: [234, 226, 245, 0.9],
  工厂: [246, 227, 180, 0.9],
};
const buildingSymbol = (color: number[]) => mesh(color, [0, 0, 0, 0.5]);
const buildings = {
  type: 'unique-value',
  field: 'FUNCTION',
  defaultSymbol: buildingSymbol([255, 255, 255, 0.9]),
  uniqueValueInfos: Object.entries(buildingColors).map(([value, color]) => ({ value, symbol: buildingSymbol(color) })),
};

export const shanghaiCityScene: GeoSceneMapConfig = {
  center: shanghai,
  zoom: 15,
  camera: { ...shanghai, heightMeters: 900, headingDegrees: 0, tiltDegrees: 40 },
  groundOpacity: 0,
  tileLayerPlacement: 'operational',
  environment: {
    weather: { type: 'sunny', cloudCover: 0.1 },
    lighting: {
      type: 'sun',
      date: new Date('2026-10-20T12:30:00+08:00'),
      directShadowsEnabled: true,
      ambientOcclusionEnabled: true,
    },
    atmosphereEnabled: true,
    atmosphere: { quality: 'high' },
    starsEnabled: true,
  },
  tileLayerUrl: `${mapServices}/SHMAP_HPJN_MAP/MapServer`,
  sceneLayers: [
    { url: `${mapServices}/shanghai_nhn/SceneServer/layers/0`, renderer: buildings },
    { url: `${cityServices}/kysq/SceneServer/layers/0` },
    { url: `${mapServices}/shanghai_nhw/SceneServer/layers/0`, renderer: buildings },
    {
      url: `${cityServices}/jsj_daolu/SceneServer/layers/0`,
      renderer: { type: 'simple', symbol: mesh([178, 165, 135, 0.7], [255, 255, 255, 0.5]) },
      zOffsetMeters: -3,
    },
    { url: `${cityServices}/jsj_tree/SceneServer/layers/0` },
  ],
};
