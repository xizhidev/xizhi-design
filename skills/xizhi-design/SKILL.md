---
name: xizhi-design
description: 使用 @xizhidev/design 实现或评审 React 界面，查阅组件导入、关键 API、Storybook 交互示例和主题令牌。
---

# Xizhi Design 组件开发

1. 查看目标应用已安装的组件库版本、样式入口和主题。用 [组件索引](references/components.md) 查组件名、中文名或 Storybook ID，再读对应单页。以目标版本的公开导出和类型核对示例。
2. 在应用入口加载 `@xizhidev/design/styles.css`。基础控件从 `@xizhidev/design` 导入，AI Element 从 `@xizhidev/design/ai-elements` 导入。BlockNote 和 TerminalView 的样式入口见各自参考。
3. 复用应用的主题令牌、业务状态和事件。使用 Thread 或 Composer 时，读取对应示例并接到应用的 `AssistantRuntimeProvider`。
4. 用应用已有的检查命令和交互预览验证导入、主题、键盘，以及本次任务涉及的加载、禁用和错误状态。

组件单页里的 Storybook 链接使用开发默认端口 6007。使用其他部署地址时，以单页标注的 Storybook ID 定位同一组件。
