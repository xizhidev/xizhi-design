---
name: xizhi-html-prd
description: 将需求、流程或草图整理成可评审的 HTML PRD，并用 @xizhidev/design 的真实 React 组件实现交互原型。
---

# Xizhi Design HTML 原型

1. 用项目已有的路由、主题和构建方式组织原型。独立原型使用 React 和 Vite。正文说明目标、关键流程、验收条件和待确认事项。
2. 打开 [组件索引](references/components.md)，按场景查看候选组件的公开导入、关键 API 和交互示例。表单可组合 Dialog、Input、Select 和 Button。对话可使用 Thread 或 Composer，并由宿主提供会话运行时。
3. 在应用入口导入 `@xizhidev/design/styles.css`。使用选定组件实现能实际操作的主路径，为本地模拟数据和结果标注演示状态，提供复测所需的重置路径。
4. 打开构建产物验证选定流程、键盘行为和目标主题。交付可打开的 HTML 预览、源文件入口，以及本地运行或构建命令。
