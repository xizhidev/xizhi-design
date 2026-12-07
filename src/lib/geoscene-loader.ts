type GeoSceneRequire = (
  modules: string[],
  resolve: (...modules: unknown[]) => void,
  reject: (error: unknown) => void,
) => void;

const versionUrl = 'https://js.geoscene.cn/4.31/';
let loader: Promise<GeoSceneRequire> | undefined;

function loadSdk(): Promise<GeoSceneRequire> {
  if (loader) return loader;

  const script = document.createElement('script');
  script.src = versionUrl;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = `${versionUrl}geoscene/css/main.css`;

  loader = Promise.all([
    waitForAsset(script),
    waitForAsset(stylesheet),
  ]).then(() => {
    const require = (window as unknown as { require?: GeoSceneRequire }).require;
    if (typeof require !== 'function') throw new Error('GeoScene AMD loader is unavailable');
    return require;
  }).catch(error => {
    script.remove();
    stylesheet.remove();
    loader = undefined;
    throw error;
  });

  return loader;
}

function waitForAsset(element: HTMLScriptElement | HTMLLinkElement) {
  return new Promise<void>((resolve, reject) => {
    const finish = (error?: Error) => {
      clearTimeout(timeout);
      element.onload = element.onerror = null;
      if (error) reject(error);
      else resolve();
    };
    const timeout = setTimeout(() => finish(new Error('GeoScene SDK load timed out')), 30_000);
    element.onload = () => finish();
    element.onerror = () => finish(new Error('GeoScene SDK could not be loaded'));
    document.head.append(element);
  });
}

export async function loadGeoSceneModules<T extends unknown[]>(modules: string[]): Promise<T> {
  const require = await loadSdk();
  return new Promise<T>((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('GeoScene module load timed out')), 30_000);
    const fail = (error: unknown) => {
      clearTimeout(timeout);
      reject(error);
    };
    try {
      require(modules, (...loaded) => {
        clearTimeout(timeout);
        resolve(loaded as T);
      }, fail);
    } catch (error) {
      fail(error);
    }
  });
}
