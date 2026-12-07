import React from 'react';

import { Button, TooltipLinkList, WithTooltip } from 'storybook/internal/components';
import { addons, types, useGlobals } from 'storybook/internal/manager-api';
import { create } from '@storybook/theming/create';
import { version } from '../package.json';
import { componentLabels } from './component-labels';
import { deprecatedComponents } from './deprecated-components';
import { themes } from './themes';

const managerThemes = {
  light: create({
    base: 'light', brandTitle: 'Xizhi Design', colorSecondary: '#526582',
    appBg: '#f7f7f7', appContentBg: '#ffffff', appBorderColor: '#e5e5e5',
    textColor: '#212121', barBg: '#ffffff',
  }),
  dark: create({
    base: 'dark', brandTitle: 'Xizhi Design', colorSecondary: '#9bb1d1',
    appBg: '#191919', appContentBg: '#212121', appBorderColor: '#373737',
    textColor: '#f5f5f5', barBg: '#212121',
  }),
};

const sidebarTagStyle: React.CSSProperties = {
  border: '1px solid currentColor',
  borderRadius: 4,
  fontSize: 10,
  lineHeight: '14px',
  paddingInline: 4,
  whiteSpace: 'nowrap',
  opacity: 0.8,
};

addons.setConfig({
  theme: managerThemes.light,
  sidebar: {
    renderLabel: (item) => {
      const label = item.type === 'docs' && item.name === 'Docs' ? '文档' : item.name;
      const componentId = item.id.replace(/--docs$/, '');
      // Group ids are derived from the sidebar path, which can differ from the CSF id.
      const title = item.type === 'component'
        ? item.children.map((id) => componentLabels.get(id.split('--')[0])).find(Boolean)
          ?? componentLabels.get(componentId)
        : item.type === 'docs' ? componentLabels.get(componentId) : undefined;
      const showTitle = title && label !== '文档' && title !== label;
      const deprecated = Object.hasOwn(deprecatedComponents, componentId);
      if (!showTitle && !deprecated) return label;

      return (
        <span style={{ display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: 5 }}>
          {label}
          {showTitle && <span style={sidebarTagStyle}>{title}</span>}
          {deprecated && <span style={{ ...sidebarTagStyle, color: '#991b1b', backgroundColor: '#fee2e2', borderColor: '#f87171', opacity: 1 }}>已废弃</span>}
        </span>
      );
    },
  },
});

function ThemeTool() {
  const [globals, updateGlobals, storyGlobals] = useGlobals();

  const current = themes.find(({ value }) => value === globals.theme) ?? themes[0];

  React.useEffect(() => {
    addons.setConfig({ theme: current.value === 'dark' ? managerThemes.dark : managerThemes.light });
  }, [current.value]);

  if (storyGlobals.theme) return <Button disabled>主题 · {current.label}</Button>;

  return (
    <WithTooltip
      placement="bottom-start"
      trigger="click"
      closeOnOutsideClick
      tooltip={({ onHide }) => (
        <TooltipLinkList
          links={themes.map(({ value, label }) => ({
            id: value,
            title: label,
            active: value === current.value,
            onClick: () => {
              updateGlobals({ theme: value });
              onHide();
            },
          }))}
        />
      )}
    >
      <Button aria-label="主题" title="主题">主题 · {current.label}</Button>
    </WithTooltip>
  );
}

addons.register('xizhi/theme', () => {
  addons.add('xizhi/theme/select', {
    type: types.TOOL,
    title: '主题',
    match: ({ viewMode }) => viewMode === 'story' || viewMode === 'docs',
    render: ThemeTool,
  });
});

addons.register('xizhi/version', () => {
  addons.add('xizhi/version/label', {
    type: types.TOOL,
    title: '组件库版本',
    match: ({ viewMode }) => viewMode === 'story' || viewMode === 'docs',
    render: () => (
      <span title={`@xizhi/design v${version}`} style={{ paddingInline: 8, whiteSpace: 'nowrap' }}>
        v{version}
      </span>
    ),
  });
});
