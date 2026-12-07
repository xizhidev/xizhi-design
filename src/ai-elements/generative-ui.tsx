'use client';

import { JSONGenerativeUI, defaultGenerativeUILibrary, renderGenerativeUI } from '@assistant-ui/generative-ui/react';

import { generativeChartVocabulary } from './generative-charts.js';
import { generativeControlVocabulary } from './generative-controls.js';

/** Cards, facts, alerts, and the rest of the model-facing vocabulary. */
export const generativeUILibrary = { ...defaultGenerativeUILibrary, ...generativeControlVocabulary, ...generativeChartVocabulary };

const generativeUI = new JSONGenerativeUI({ library: generativeUILibrary });

/** Frontend tool. Its render draws the model's `{ _type, ...props }` tree with renderGenerativeUI. */
export const generativeToolkit = {
  present: generativeUI.present({ display: 'standalone' }),
};

/** 使用已注册的界面词汇来展示结构化输出。 */
export function GenerativeUI({ node, onAction }: {
  node: unknown;
  onAction?: NonNullable<NonNullable<Parameters<typeof renderGenerativeUI>[2]>['dispatch']>;
}) {
  const content = renderGenerativeUI(node, generativeUILibrary, { status: 'done', dispatch: onAction });
  return node && typeof node === 'object'
    ? <div data-slot="generative-ui">{content}</div>
    : <>{content}</>;
}
