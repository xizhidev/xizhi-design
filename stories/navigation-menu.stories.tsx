import type { Meta, StoryObj } from '@storybook/react';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "../src/index.js";

function Example() {
  return (
    <NavigationMenu><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="/">首页</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>
  );
}

export default {
  id: 'ui-navigation-menu',
  title: '基础组件/NavigationMenu',
  component: NavigationMenu,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
