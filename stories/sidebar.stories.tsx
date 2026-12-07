import type { Meta, StoryObj } from '@storybook/react';
import { Folder, LayoutDashboard, Settings } from 'lucide-react';
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider,
} from '../src/index.js';

const sections = [
  { label: '工作台', Icon: LayoutDashboard, active: true },
  { label: '项目', Icon: Folder, active: false },
];

function Example() {
  return (
    <SidebarProvider className="h-64 !min-h-0 w-full max-w-xl overflow-hidden rounded-xl border bg-card">
      <Sidebar collapsible="none" className="!w-40 shrink-0 border-r sm:!w-48">
        <SidebarHeader className="border-b px-3 py-4">
          <span className="text-sm font-semibold">Xizhi 工作区</span>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>工作区导航</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sections.map(({ label, Icon, active }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton isActive={active}><Icon aria-hidden="true" />{label}</SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem><SidebarMenuButton><Settings aria-hidden="true" />设置</SidebarMenuButton></SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <section className="min-w-0 grow p-5">
        <h3 className="text-base font-semibold">工作台</h3>
        <p className="mt-2 text-sm text-muted-foreground">这里展示当前项目和最近活动。</p>
      </section>
    </SidebarProvider>
  );
}

export default {
  id: 'ui-sidebar',
  title: '基础组件/Sidebar',
  component: Sidebar,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example, parameters: { layout: 'padded' } };
