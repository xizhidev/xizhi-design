# 更新日志

## 未发布

## 0.1.3

- MarkdownText 支持净化前改写链接，ToolCall 保留结果换行。
- 新增独立 McpAppFrame 文档和远程示例。EmbeddedCard 支持通用内容，兼容原名称，并新增网页与本地交互地图预览。

## 0.1.2

- feat: 问答支持自由文本、重试和回执，Composer 支持斜杠技能搜索与回填，工具计时更新时保留运行圆环。Work 示例补充短窗口技能菜单和长草稿布局，独立回归场景仅供测试。

## 0.1.1

- 文档：补充 npm 安装、样式导入、Storybook 入口和版本记录约定。

## 0.1.0

- chore: npm 发布包名统一为 `@xizhidev/design`，Storybook 使用 Vercel 静态构建。

- chore: 补充仓库 AGENTS.md、组件实现与 HTML 原型 Skill、逐组件参考生成脚本和安装入口。

- chore: Storybook 新增 Agent 接入和组件性能测试两页，提供公开组件入口、接入示例、本地复测流程及历史实测。

- feat: Thread 支持标题栏、消息前后和输入框上下插槽，以及可配置滚动区域和回到底部按钮，可嵌入聊天页与业务侧栏。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数均为 92 ms，P95 均为 208 ms。示例就绪中位数 100.4 → 104.1 ms，P95 198.4 → 188.2 ms。输入响应中位数 21.0 → 27.4 ms，P95 31.1 → 34.0 ms。实验室 Web Vitals 各 2 个样本，LCP 324–352 → 332–368 ms，CLS 均为 0，INP 无样本。
- chore: Storybook 使用 Thread 作为会话示例入口，补充侧栏会话示例，并兼容原 MessagePair 导入。
- chore: Storybook 将代码高亮文档统一到 ShikiHighlighter，继续兼容原 SyntaxHighlighter 导入。
- fix: Reasoning 的展开标题在窄容器和重播时保持单行，空间不足时显示省略号。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本，对比旧的有边框示例。首次内容绘制中位数 88 → 68 ms，P95 172 → 144 ms。示例就绪中位数 99.9 → 80.9 ms，P95 171.1 → 142.1 ms。折叠响应中位数 28.7 → 23.0 ms，P95 397.8 → 25.5 ms。实验室 Web Vitals 各 2 个样本，LCP 112–144 → 108–160 ms，INP 0–8 → 16 ms，CLS 均为 0。
- chore: Reasoning 的 Storybook 示例使用透明无边框样式。
- chore: OverflowTitle 移到基础组件，支持从包根导入，并兼容原 AI Element 导入。
  同环境悬停滚动预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数均为 60 ms，P95 均为 132 ms。示例就绪中位数 71.8 → 72.7 ms，P95 138 → 140.2 ms。实验室 Web Vitals 各 2 个样本，LCP 104–172 → 100–144 ms，CLS 均为 0，INP 无样本。
- fix: MessageQueue 编辑待发送消息时，在 Composer 标题栏和正文之间显示分割线。
- feat: MessageQueue 支持折叠、悬停操作与立即发送，示例在 Composer 内编辑排队消息。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数 80 → 76 ms，P95 192 → 176 ms。示例就绪中位数 94.0 → 88.7 ms，P95 172.1 → 172.0 ms。实验室 Web Vitals 各 2 个样本，LCP 692–740 → 676–752 ms，CLS 0 → 0.00255，INP 无样本。
- feat: MessageQueue 支持将待发消息设为下一条、编辑及移除，演示控制独立于会话。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数 84 → 80 ms，P95 196 → 192 ms。示例就绪中位数 94.8 → 94.0 ms，P95 180.4 → 172.1 ms。实验室 Web Vitals 各 2 个样本，LCP 700–732 → 692–740 ms，CLS 均为 0，INP 无样本。
- chore: MessageQueue 多轮对话示例将队列放在 Composer 正上方，可移除待发送项并演示按顺序发送。
- fix: MessagePair 用户气泡与 Thread 共用消息配色，并在文档明确单轮预览用途。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数 80 → 60 ms，P95 156 → 136 ms。示例就绪中位数 91.2 → 74.1 ms，P95 155 → 133.1 ms。实验室 Web Vitals 各 2 个样本，LCP 140–212 → 112–128 ms，CLS 最大值 0.000463 → 0.000430，INP 无样本。
- fix: MessageActions 用户消息编辑示例为滚动条预留空间，避免覆盖长消息文字。
- fix: MessageActions 用户消息编辑示例移除输入区边框、聚焦描边和拖拽手柄，使编辑内容融入消息卡片。
- feat: MessageActions 支持用户消息样式，默认仅显示复制，按需显示时间与编辑按钮，并提供可交互的编辑示例。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数 84 → 84 ms，P95 200 → 148 ms。示例就绪中位数 95.5 → 98.5 ms，P95 206.1 → 154.8 ms。点赞响应中位数 26 → 26 ms，P95 32.6 → 30.3 ms。实验室 Web Vitals 各 2 个样本，INP 8 → 0–8 ms，CLS 均为 0，LCP 均无有效样本。
- chore: MessageActions 默认示例只展示复制、点赞和点踩，朗读、分享、分支和时间集中在可选示例。
- fix: MessageActions 在操作栏末尾按需显示时间，提供可选朗读、分享和新对话分支入口，分支菜单仅显示对应操作。可通过 showTimestamp 隐藏时间。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数 84 → 84 ms，P95 172 → 200 ms。示例就绪中位数 95.7 → 95.5 ms，P95 171.6 → 206.1 ms。点赞响应中位数 19.6 → 26 ms，P95 27.7 → 32.6 ms。实验室 Web Vitals 各 2 个样本，INP 8–16 → 8 ms，CLS 均为 0，LCP 均无有效样本。
- fix: MarkdownText 修复浅色与深色主题下 Mermaid 图形、连线和文字的显示，助手对话示例支持重新播放和停止流式回复。
  同环境主预览复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，各 5 个有效样本。首次内容绘制中位数 80 → 84 ms，P95 188 → 208 ms。示例就绪中位数 91.8 → 95.2 ms，P95 171.6 → 200.3 ms。实验室 Web Vitals 各 2 个样本，LCP 164–192 → 176–228 ms，CLS 均为 0，INP 无样本。
- fix: 修复 MarkdownText 将数字脚注误识别成引用卡片的问题，保留脚注与正文之间的跳转。
- chore: 丰富 MarkdownText 助手对话示例，展示灰度发布复盘中的表格、脚注、公式、流程图、高亮代码和交接待办。
- feat: MarkdownText 增量缓存闭合块，未闭合时显示源码，并在闭合后异步渲染高亮、Mermaid 与公式。
  本地同环境复测使用 Apple M4 Pro、Darwin 25.3.0、Chrome 158.0.8127.108，主预览各 5 个有效样本。首次内容绘制中位数 76 → 80 ms，P95 176 → 188 ms；示例就绪中位数 88.4 → 91.8 ms，P95 169.8 → 171.6 ms。与 Chrome 旧补丁版本的归档基线相比，首次内容绘制中位数持平，示例就绪中位数增加 5 ms。
  实验室 Web Vitals 有 2 个有效样本，LCP 164–192 ms，CLS 0，INP 无样本。合成流式样本含 450 个已闭合块和 32 次追加，同一解析器整段解析与增量解析的 5 轮中位耗时分别为 616 ms 和 17 ms。
- feat: DirectiveText 使用无前缀的内联图标和文本显示指令，点击可打开详情浮层并支持自定义内容。
  本地性能基准无法启动临时监听端口，组件性能和 Core Web Vitals 均未取得样本。
- feat: ConversationMap 为已收藏的会话锚点显示常驻圆点，收藏和取消收藏时同步更新。
  本地基准脚本无法启动临时监听端口，组件性能和 Core Web Vitals 均无有效样本。
- fix: Composer 使用可接入自定义转写器的麦克风适配器，点击停止立即释放音轨；Storybook 在本机完成中文转写。
  本地基准脚本无法启动临时监听端口，组件性能和 Core Web Vitals 均无有效样本。
- fix: Composer 支持隐藏加号和语音按钮，调整模型选择位置，修复添加菜单的整行高亮，并为语音转文字补充开始、停止与失败反馈。
  本地基准脚本无法启动临时监听端口，组件性能和 Core Web Vitals 均无有效样本。
- feat: Composer 使用加号菜单添加文件并支持扩展动作；Thread 用户气泡用 DirectiveText 渲染 /、@、# 指令。
- feat: ConversationMap 优化标记到预览的悬停过渡，支持可选收藏和键盘切换，并在会话示例中加入平滑滚动。
- feat: Trace 更名为 ActivityLog 并保留旧导出；RunActivity 运行时共用文字流光效果。
- chore: WebPreview 增加会话浏览器活动的组合示例。
- feat: Composer 增加附件、模型切换、语音听写和 / @ # 建议；MessageActions 增加 Tooltip 与消息时间。
- chore: AI Element 会话示例将执行过程改为默认折叠的耗时摘要，展开仍显示执行步骤。
- feat: NavigationMenu 更新为 Menu，规范菜单间距，补充模型刻度滑块、拼图滑块和 Neo4j 图谱映射示例，并将回到底部按钮改为圆形。
- fix: DrawingCanvas 结束文字输入后自动切回选择与平移，点击画布确认时不再开启新的文字框。
- feat: Flow 更新深色缩放控件并隐藏角标，统一 Toast、Drawer、Select、ScrollArea、Popover 入口，增加双滑块和环形进度，补充导航预览并移除问卷和 Marker。
- feat: DrawingCanvas 支持无限画布平移、以指针为中心缩放，以及选中文字后拖动和调整大小。
- feat: DrawingCanvas 支持点击画布直接输入文字，更新手绘图标，并提供八种图形的工具菜单。
- feat: DrawingCanvas 增加图标工具栏、主题画布和快捷色板，按工具切换鼠标指针并显示橡皮范围。
- fix: 修复本地 Storybook 中 CodeEditor 的 Codicon 字体请求被拦截、折叠图标显示为方框的问题。
- feat: CodeEditor 接入 Monaco，支持行号、折叠、查找及 JSON、JS、TS 语言服务，编辑器和 Worker 按需加载。
- chore: CodeEditor 语言切换和 Dialog 的 MCP 类型示例统一使用 Select。
- fix: Calendar 日期悬停使用主题交互底色，已选日期悬停时保留选中文字对比。
- fix: Button 深色主题修正实底危险、胶囊、禁用和提交中状态的文字与背景对比。
- fix: Button 渐变变体统一使用主题前景色，深色模式的浅渐变使用深色文字。
- chore: 移除基础组件 Bubble 及其子组件、公开导出和 Storybook 文档。
- chore: Storybook 组件示例展示可复制的 TSX，包含实际使用的导入、示例数据和组件导出。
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
- fix: 助手会话示例移除助手头像，用户消息统一使用主题气泡颜色。
- chore: 助手会话示例去除助手标签，基础组件移除会话示例，图表文档整理到独立 Chart 分组。
