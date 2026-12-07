import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "../src/index.js";

function Example() {
  return (
    <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">首页</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>项目</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
  );
}

export default {
  id: 'ui-breadcrumb',
  title: '基础组件/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
