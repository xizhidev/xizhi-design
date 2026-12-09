# Sidebar · 侧栏

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为应用提供可折叠的导航区。

**关键 API**　将 Sidebar 放在 SidebarProvider 内，SidebarTrigger 用于切换。在 SidebarMenuItem 内把 SidebarMenuBadge 放在按钮旁，variant 可设为 dot、count 或 loading，图标折叠态也会显示。loading 可用于标记正在生成的会话。通过按钮的 aria-label 提供新动态或未读数量。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Folder, LayoutDashboard, Settings } from 'lucide-react';
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider,
} from "@xizhidev/design";

const sections = [
  { label: '工作台', Icon: LayoutDashboard, active: true },
  { label: '项目', Icon: Folder, active: false },
];

export function Example() {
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
```

[Storybook · ui-sidebar](http://localhost:6007/?path=/docs/ui-sidebar--docs)
