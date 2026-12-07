'use client';

import { animate, stagger, svg } from 'animejs';
import { useReducedMotion } from 'motion/react';
import { useLayoutEffect, useRef, type ComponentProps, type ReactElement } from 'react';

export type SvgDrawRange = `${number} ${number}`;
const drawIn: readonly SvgDrawRange[] = ['0 0', '0 1'];
const geometry = 'path, line, polyline, polygon, rect, circle, ellipse';
const drawAttributes = ['pathLength', 'draw', 'stroke-dasharray', 'stroke-dashoffset'];

export type AnimeSvgDrawProps = ComponentProps<'svg'> & {
  /** 已解析的内联 SVG 根元素。 */
  svg?: ReactElement<ComponentProps<'svg'>, 'svg'>;
  /** 归一化描边范围，每帧依次指定起点和终点。 */
  frames?: readonly SvgDrawRange[];
  /** 播放时长，单位为毫秒。 */
  duration?: number;
  /** 相邻元素的启动间隔，单位为毫秒。 */
  staggerMs?: number;
  /** 匹配当前画布内需绘制的图形。 */
  target?: string;
  loop?: boolean;
};

export function AnimeSvgDraw({
  frames = drawIn, duration = 900, staggerMs = 0, target = geometry, loop = false, svg: artwork, children, ...props
}: AnimeSvgDrawProps) {
  const content = children ?? artwork?.props.children;
  const { ref: artworkRef, ...artworkProps } = artwork?.props ?? {};
  const ref = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const elements = Array.from(ref.current?.querySelectorAll<SVGGeometryElement>(target) ?? []);
    const first = frames[0];
    const last = frames.at(-1);
    if (!elements.length || !first || !last) return;

    const restore = elements.map((element) => {
      const values = drawAttributes.map((attribute) => element.getAttribute(attribute));
      const cap = element.style.strokeLinecap;
      return () => {
        drawAttributes.forEach((attribute, index) => {
          const value = values[index];
          if (value === null) element.removeAttribute(attribute);
          else element.setAttribute(attribute, value);
        });
        element.style.strokeLinecap = cap;
      };
    });

    const drawables = svg.createDrawable(elements);
    const staticFrame = reduced && loop ? '0 1' : last;
    if (reduced || duration <= 0 || frames.length === 1) {
      drawables.forEach((element) => element.setAttribute('draw', staticFrame));
      return () => restore.forEach((reset) => reset());
    }

    drawables.forEach((element) => element.setAttribute('draw', first));
    const animation = animate(drawables, {
      draw: [...frames], duration, delay: stagger(staggerMs), loop, ease: 'inOutQuad',
    });
    return () => {
      animation.cancel();
      restore.forEach((reset) => reset());
    };
  }, [content, duration, frames, loop, reduced, staggerMs, target]);

  return <svg {...artworkProps} {...props} ref={artworkRef ? (node) => {
    ref.current = node;
    if (typeof artworkRef === 'function') return artworkRef(node);
    artworkRef.current = node;
  } : ref} data-slot="anime-svg-draw">{content}</svg>;
}
