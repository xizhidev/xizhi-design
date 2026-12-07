'use client';

import { ImageContentFilterError, ImageFilename, ImageGenerating, ImagePreview, ImageRoot, ImageZoom } from './upstream/image.js';
import { Download, RefreshCw } from 'lucide-react';
import { cn } from './cn.js';

type ImageStatus = { type?: string; reason?: string };
type ImageSize = 'sm' | 'default' | 'lg' | 'full';
type ImageVariant = 'outline' | 'ghost' | 'muted';

export type ImagePartProps = {
  type?: 'image';
  image: string;
  filename?: string;
  status?: ImageStatus;
  variant?: ImageVariant;
  size?: ImageSize;
  className?: string;
};

export { ImageRoot, ImagePreview, ImageFilename };

export function Image({ image, filename, status, variant, size, className }: ImagePartProps) {
  const alt = filename || '消息图片';
  return (
    <ImageRoot variant={variant} size={size} className={className}>
      {status?.type === 'running' ? <ImageGenerating /> :
        status?.type === 'incomplete' && status.reason === 'content-filter'
          ? <ImageContentFilterError reason="图片未通过内容检查。" />
          : <ImageZoom src={image} alt={alt}><ImagePreview src={image} alt={alt} /></ImageZoom>}
      <ImageFilename>{filename}</ImageFilename>
    </ImageRoot>
  );
}

export function ImageActions({ part, onRegenerate, regenerating = false }: { part: Pick<ImagePartProps, 'image' | 'filename'>; onRegenerate?: () => void; regenerating?: boolean }) {
  return <div data-slot="image-actions" className="yw-image-actions">
    <a href={part.image} download={part.filename || 'image.png'} aria-label="Download image"><Download size={14} /></a>
    {onRegenerate && <button type="button" aria-label="Regenerate image" onClick={onRegenerate}><RefreshCw className={regenerating ? 'yw-spin' : undefined} size={14} /></button>}
  </div>;
}

export const MessageImage = Object.assign(Image, {
  Root: ImageRoot,
  Preview: ImagePreview,
  Filename: ImageFilename,
  Actions: ImageActions,
});
