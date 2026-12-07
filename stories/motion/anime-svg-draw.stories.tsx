import { AnimeSvgDraw } from '../../src/index.js';

export default { title: '动效/SVG 路径绘制', component: AnimeSvgDraw };
export const Preview = {
  name: '路径预览',
  render: () => (
    <AnimeSvgDraw viewBox="0 0 200 120" width="260" aria-label="山形路径">
        <path d="M12 98 76 26l35 39 28-28 49 61" fill="none" stroke="#154d43" strokeWidth="4" />
    </AnimeSvgDraw>
  ),
};
