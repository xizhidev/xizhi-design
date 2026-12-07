import type { Preview } from '@storybook/react';
import { useLayoutEffect, type ReactNode } from 'react';
import '../src/styles.css';
import './utilities.css';
import './docs.css';
import { defaultTheme } from './themes';
import { ComponentDocs } from './ComponentDocs';
import { ThemeDocsContainer } from './ThemeDocsContainer';

function PreviewTheme({ theme, children }: { theme: string; children: ReactNode }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.xizhiTheme = theme;
    root.classList.toggle('dark', theme === 'dark');

    return () => {
      delete root.dataset.xizhiTheme;
      root.classList.remove('dark');
    };
  }, [theme]);

  return children;
}

const preview: Preview = {
  globalTypes: {
    theme: { description: '组件预览主题' },
  },
  initialGlobals: { theme: defaultTheme },
  decorators: [
    (Story, context) => (
      <PreviewTheme theme={context.globals.theme ?? defaultTheme}>
        <Story />
      </PreviewTheme>
    ),
  ],
  parameters: {
    layout: 'centered',
    backgrounds: { disable: true },
    docs: {
      container: ThemeDocsContainer,
      toc: { title: '本页目录', headingSelector: 'h2, h3' },
      page: ComponentDocs,
    },
    options: {
      // @ts-expect-error Storybook evaluates the serialized comparator as plain JavaScript.
      storySort: (left, right) => {
        const groups = ['开始使用', '设计指南', '设计基础', '基础组件', 'Chart', 'AI Element', '动效'];
        const [leftGroup, leftComponent] = left.title.split('/');
        const [rightGroup, rightComponent] = right.title.split('/');
        const leftRank = groups.indexOf(leftGroup);
        const rightRank = groups.indexOf(rightGroup);
        const sectionOrder = (leftRank < 0 ? groups.length : leftRank) - (rightRank < 0 ? groups.length : rightRank);

        if (sectionOrder) return sectionOrder;
        if (leftGroup === '开始使用') {
          const pages = ['快速上手', 'CHANGELOG', 'Agent 接入'];
          const leftPage = pages.indexOf(leftComponent);
          const rightPage = pages.indexOf(rightComponent);
          return (leftPage < 0 ? pages.length : leftPage) -
            (rightPage < 0 ? pages.length : rightPage);
        }
        if (leftGroup === '设计指南') {
          const pages = ['设计价值观', '设计规范', '设计模式', '设计资源', '组件性能测试'];
          return pages.indexOf(leftComponent) - pages.indexOf(rightComponent);
        }
        if (leftGroup === '动效') {
          const order = ['Anime.js', 'GSAP', 'Motion'];
          return order.indexOf(leftComponent) - order.indexOf(rightComponent);
        }
        if (leftGroup === '基础组件' || leftGroup === 'Chart' || leftGroup === 'AI Element') {
          return (leftComponent ?? '').localeCompare(rightComponent ?? '', 'en', { sensitivity: 'base', numeric: true });
        }
        return 0;
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
