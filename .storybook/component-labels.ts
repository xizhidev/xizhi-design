import { components } from '../src/docs/components.js';

export const componentLabels = new Map<string, string>(
  Object.values(components).map(({ id, title }) => [id, title]),
);
