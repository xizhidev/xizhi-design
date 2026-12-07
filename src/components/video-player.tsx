import type { ComponentProps } from 'react';
import { cn } from '../lib/cn.js';

export type VideoPlayerProps = ComponentProps<'video'>;

export function VideoPlayer({
  className, controls = true, playsInline = true, preload = 'metadata', children, ...props
}: VideoPlayerProps) {
  return (
    <video
      aria-label="视频播放器"
      {...props}
      data-slot="video-player"
      controls={controls}
      playsInline={playsInline}
      preload={preload}
      className={cn('block aspect-video w-full rounded-xl bg-black object-contain', className)}
    >
      {children}
      当前浏览器无法播放此视频。
    </video>
  );
}
