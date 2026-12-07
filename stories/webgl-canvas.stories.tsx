import type { Meta, StoryObj } from '@storybook/react';
import { WebGLCanvas, type WebGLCanvasProps } from '../src/index.js';

const createRenderer: WebGLCanvasProps['createRenderer'] = (gl) => ({
  render({ time, width, height }) {
    gl.viewport(0, 0, width, height);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0.06, 0.09, 0.17, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const size = Math.max(1, Math.floor(Math.min(width, height) / 5));
    gl.enable(gl.SCISSOR_TEST);
    for (let index = 0; index < 3; index += 1) {
      const phase = time / 900 + index * 2;
      const x = Math.floor((width - size) * (0.5 + Math.cos(phase) * 0.33));
      const y = Math.floor((height - size) * (0.5 + Math.sin(phase) * 0.30));
      gl.scissor(x, y, size, size);
      gl.clearColor(0.25 + index * 0.22, 0.55 - index * 0.13, 0.95, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
    gl.disable(gl.SCISSOR_TEST);
  },
});

export default {
  id: 'ui-webgl-canvas',
  title: '基础组件/WebGLCanvas',
  component: WebGLCanvas,
  parameters: { layout: 'padded' },
  tags: ['autodocs', '!dev'],
  argTypes: { version: { options: [1, 2] } },
} satisfies Meta<typeof WebGLCanvas>;

export const Animated: StoryObj = {
  name: '实时渲染',
  render: () => <WebGLCanvas className="mx-auto max-w-xl rounded-xl" aria-label="WebGL 动态色块" createRenderer={createRenderer} animated />,
};

export const Static: StoryObj = {
  name: '按需渲染',
  render: () => <WebGLCanvas className="mx-auto max-w-xl rounded-xl" aria-label="WebGL 静态色块" createRenderer={createRenderer} />,
};
