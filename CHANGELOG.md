# 更新日志

## 本次变更

- feat: 迁移基础组件、AI Element 和动效，提供可交互的中文 Storybook 示例。
- chore: 对齐 Storybook 的导航、中文组件文档布局和预览工具栏。
- fix: 将浅色和深色主题调整为 Codex 风格的中性色，并同步 Storybook 预览配色。
  本地性能采样未运行成功，基准脚本无法在当前环境启动临时监听端口。
- fix: 更新浅深主题和标准控件的悬停、按下、键盘焦点样式，补充四个 Storybook 主题样板。
- chore: 移除已废弃的 KeyboardShortcut、SettingsSelect、Maps 组件及空智四库按钮示例，时间选择器改用通用 Select。
- fix: 移除 Composer 输入区的双重焦点描边，浅色输入区改用中性灰，错误输入框聚焦时保留单道错误色描边。
- fix: 普通输入框聚焦时使用单道边框，移除叠加在控件外侧的焦点描边。
- fix: 错误输入框聚焦时保持原有红色边框粗细，移除叠加的内描边。
- fix: 弹窗触发和关闭按钮继承描边按钮的悬停、按下与焦点反馈。
- feat: 工具组支持行内折叠样式，运行活动嵌套折叠时保留工具组展开状态。
- feat: ToolGroup 和 RunActivity 支持独立折叠和 defaultOpen，无需调用方维护展开状态。
- fix: 移除 Composer 发送按钮空闲时多余的圆形内描边，保留键盘焦点样式。
- feat: SidebarMenuBadge 支持右上角蓝点和数字徽标，纯图标侧栏也可显示。
- feat: Badge 支持圆点和数字徽标，Storybook 增加状态、未读数量和自定义文字示例。
- feat: AI Element 新增 OverflowTitle，会话长标题默认静止，悬停时滚动，移开后复位。
- feat: SidebarMenuBadge 支持生成中的加载圈，侧栏会话示例展示生成结束后切换为新动态蓝点。
- feat: 会话列表悬停或聚焦时用操作按钮替换行尾状态，标题支持渐隐截断，示例行距设为 1px。
- feat: 新增八组标准颜色色阶和基础黑白色，Storybook 提供标准色卡与 CSS 变量复制。
- feat: Storybook 增加设计令牌参考、Xizhi 浅色与深色预览，以及支持导出 CSS 和 design.md 的自定义品牌主题。
- feat: 设计令牌文档增加分层规范，以及颜色、字体、间距、圆角和阴影的分类预览。
- feat: 自定义品牌主题支持按设计令牌分类编辑全部覆盖项，分别保留浅深主题草稿并导出。
- fix: 自定义品牌主题移除重复的屏幕取色入口，ColorPicker 支持隐藏独立取色按钮。
