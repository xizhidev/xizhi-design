import { Ellipsis, Link2, Pencil } from 'lucide-react';
import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
  Menu, MenuContent, MenuItem, MenuLink,
  MenuList, MenuTrigger,
} from '../src/index.js';

const groups = [
  { label: '产品', links: [
    { title: '项目空间', description: '浏览和管理团队项目' },
    { title: '工作流', description: '配置自动化流程' },
  ] },
  { label: '资源', links: [
    { title: '快速上手', description: '从第一个项目开始' },
    { title: '更新日志', description: '查看近期发布的功能' },
  ] },
];

function Example() {
  const [current, setCurrent] = useState('首页');

  return (
    <div className="grid gap-4">
      <Menu aria-label="主导航">
        <MenuList>
          <MenuItem>
            <MenuLink href="#home" active={current === '首页'} onClick={(event) => {
              event.preventDefault();
              setCurrent('首页');
            }}>首页</MenuLink>
          </MenuItem>
          {groups.map(({ label, links }) => (
            <MenuItem key={label}>
              <MenuTrigger>{label}</MenuTrigger>
              <MenuContent className="grid w-60 gap-px space-y-0 p-2">
                {links.map(({ title, description }) => (
                  <MenuLink key={title} href={`#${title}`} active={current === title} onClick={(event) => {
                    event.preventDefault();
                    setCurrent(title);
                  }}>
                    <span>{title}</span>
                    <span className="text-xs text-muted-foreground">{description}</span>
                  </MenuLink>
                ))}
              </MenuContent>
            </MenuItem>
          ))}
        </MenuList>
      </Menu>
      <p className="text-sm text-muted-foreground" aria-live="polite">当前页面：{current}</p>
    </div>
  );
}

export default {
  id: 'ui-navigation-menu',
  title: '基础组件/Menu',
  component: Menu,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '直达链接与多级菜单', render: Example };

export const Links: StoryObj = {
  name: '纯链接导航与当前页',
  render: () => (
    <Menu aria-label="文档导航">
      <MenuList>
        <MenuItem><MenuLink href="#design" active>设计规范</MenuLink></MenuItem>
        <MenuItem><MenuLink href="#components">组件</MenuLink></MenuItem>
      </MenuList>
    </Menu>
  ),
};

export const Actions: StoryObj = {
  name: '图标触发的操作菜单',
  render: function ActionMenu() {
    const [action, setAction] = useState('暂无操作');
    return (
      <div className="grid gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline"><Ellipsis aria-hidden="true" /> 项目操作</Button>} />
          <DropdownMenuContent align="start" className="grid gap-px space-y-0">
            <DropdownMenuItem onClick={() => setAction('已选择复制链接')}><Link2 />复制链接</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAction('已选择重命名')}><Pencil />重命名</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>移交所有权</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <p aria-live="polite" className="text-sm text-muted-foreground">{action}</p>
      </div>
    );
  },
};
