import { AnimeSvgDraw } from '../../src/index.js';

export default { id: 'motion-anime-svg-draw', title: '动效/Anime.js/AnimeSvgDraw', component: AnimeSvgDraw, tags: ['autodocs', '!dev'] };
export const Preview = {
  name: '路径预览',
  render: () => (
    <AnimeSvgDraw viewBox="0 0 200 120" width="260" aria-label="山形路径">
        <path d="M12 98 76 26l35 39 28-28 49 61" fill="none" stroke="currentColor" strokeWidth="4" />
    </AnimeSvgDraw>
  ),
};
