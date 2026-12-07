import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Archive, Pin, Folder, House, Inbox, LayoutDashboard, Settings } from 'lucide-react';
import {
  Button, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,
  SidebarMenuBadge, SidebarMenuItem, SidebarProvider, TooltipProvider,
} from '../src/index.js';
import { OverflowTitle } from "../src/ai-elements/index.js";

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

const destinations = [
  { label: '首页', Icon: House, badge: 'dot', accessibleLabel: '首页，有新动态' },
  { label: '收件箱', Icon: Inbox, badge: 'count', accessibleLabel: '收件箱，3 条未读' },
  { label: '设置', Icon: Settings, accessibleLabel: '设置' },
];

function IconNavigationExample() {
  const [current, setCurrent] = useState('首页');
  return (
    <TooltipProvider>
      <SidebarProvider className="h-48 !min-h-0 w-full max-w-sm rounded-xl border bg-card">
        <Sidebar collapsible="none" className="!w-14 shrink-0 rounded-s-xl border-e">
          <SidebarContent>
            <SidebarMenu className="items-center gap-1.5 p-2">
              {destinations.map(({ label, Icon, badge, accessibleLabel }) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton
                    aria-label={accessibleLabel}
                    aria-pressed={current === label}
                    isActive={current === label}
                    tooltip={{ children: label, hidden: false }}
                    onClick={() => setCurrent(label)}
                    className="size-9 justify-center rounded-lg"
                  >
                    <Icon aria-hidden="true" />
                  </SidebarMenuButton>
                  {badge === 'dot' && <SidebarMenuBadge variant="dot" aria-hidden="true" />}
                  {badge === 'count' && <SidebarMenuBadge variant="count" aria-hidden="true">3</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <section className="min-w-0 grow p-5">
          <h3 className="text-base font-semibold">{current}</h3>
        </section>
      </SidebarProvider>
    </TooltipProvider>
  );
}

export const IconNavigation: StoryObj = {
  name: '纯图标导航与提示',
  render: IconNavigationExample,
  parameters: { layout: 'padded' },
};

const conversations = [
  { title: '工作区长任务执行记录与阶段进度汇总', badge: 'dot', accessibleLabel: '工作区长任务执行记录与阶段进度汇总，有新动态' },
  { title: '设计评审反馈', badge: 'count', accessibleLabel: '设计评审反馈，3 条未读' },
  { title: '本周项目整理', accessibleLabel: '本周项目整理' },
] as const;

function ConversationBadgesExample() {
  const [running, setRunning] = useState(true);
  const [current, setCurrent] = useState<string>(conversations[0].title);
  const [pinned, setPinned] = useState<string | null>(null);
  const [archived, setArchived] = useState<string[]>([]);
  const visible = conversations.filter(({ title }) => !archived.includes(title));
  const ordered = [...visible].sort((left, right) => Number(right.title === pinned) - Number(left.title === pinned));

  return (
    <SidebarProvider className="h-48 !min-h-0 w-full max-w-md rounded-xl border bg-card">
      <Sidebar collapsible="none" className="!w-56 max-w-full shrink-0 rounded-s-xl border-e">
        <SidebarHeader className="px-3 pt-3 text-xs font-medium text-muted-foreground">最近会话</SidebarHeader>
        <SidebarContent>
          <SidebarMenu className="gap-[1px] p-2">
            {ordered.map(({ title, accessibleLabel, ...item }) => {
              const generating = title === conversations[0].title && running;
              const isPinned = title === pinned;
              return (
                <SidebarMenuItem key={title}>
                  <SidebarMenuButton
                    aria-label={generating ? `${title}，正在生成` : accessibleLabel}
                    isActive={current === title}
                    onClick={() => setCurrent(title)}
                    className="pe-9 group-hover/menu-item:pe-[4.25rem] group-focus-within/menu-item:pe-[4.25rem]"
                  >
                    <OverflowTitle overflowStyle="fade" className="flex-1">{title}</OverflowTitle>
                  </SidebarMenuButton>
                  {'badge' in item && (
                    <SidebarMenuBadge
                      variant={generating ? 'loading' : item.badge}
                      aria-hidden="true"
                      className="end-3 top-1/2 -translate-y-1/2 group-hover/menu-item:hidden group-focus-within/menu-item:hidden"
                    >
                      {item.badge === 'count' ? 3 : null}
                    </SidebarMenuBadge>
                  )}
                  <div className="absolute end-1 inset-y-0 hidden items-center gap-0.5 group-hover/menu-item:flex group-focus-within/menu-item:flex">
                    <Button variant="ghost" size="icon-xs" aria-label={isPinned ? '取消置顶' : '置顶'} aria-pressed={isPinned}
                      onClick={() => setPinned(isPinned ? null : title)}>
                      <Pin aria-hidden="true" className={isPinned ? 'fill-current' : undefined} />
                    </Button>
                    <Button variant="ghost" size="icon-xs" aria-label="归档" onClick={() => {
                      setArchived([...archived, title]);
                      if (current === title) setCurrent(ordered.find((entry) => entry.title !== title)?.title ?? '');
                    }}>
                      <Archive aria-hidden="true" />
                    </Button>
                  </div>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <section className="min-w-0 grow p-3 text-sm">
        <h3 className="truncate font-medium">{current || '没有会话'}</h3>
        <button type="button" onClick={() => setRunning((value) => !value)} className="mt-3 rounded-md border px-2 py-1 hover:bg-accent">
          {running ? '结束生成' : '开始生成'}
        </button>
        {archived.length > 0 && (
          <button type="button" onClick={() => setArchived([])} className="mt-2 block rounded-md border px-2 py-1 hover:bg-accent">恢复归档</button>
        )}
      </section>
    </SidebarProvider>
  );
}

export const ConversationBadges: StoryObj = {
  name: '会话列表与行尾徽标',
  render: ConversationBadgesExample,
  parameters: { layout: 'padded' },
};
