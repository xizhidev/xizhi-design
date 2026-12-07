import type { Meta, StoryObj } from '@storybook/react';
import { VideoPlayer } from '../src/index.js';

export default {
  id: 'ui-video-player',
  title: '基础组件/VideoPlayer',
  component: VideoPlayer,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof VideoPlayer>;

export const Preview: StoryObj = {
  name: '播放与全屏',
  render: () => (
    <VideoPlayer className="mx-auto max-w-xl" src={new URL('./assets/player-demo.mp4', import.meta.url).href}
      aria-label="流动色带演示视频" />
  ),
};
