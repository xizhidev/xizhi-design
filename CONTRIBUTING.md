# 贡献指南

欢迎修复问题、改进组件文档和补充 Storybook 示例。报告普通问题时，请注明组件库版本、React 版本、最小复现和预期行为。安全问题请走[安全政策](SECURITY.md)中的私下报告渠道。

## 本地开发

使用 Bun 1.3.14 安装依赖并启动 Storybook：

```sh
bun install --frozen-lockfile
bun run storybook
```

打开 `http://localhost:6007`，在对应组件的 Story 中验证改动。

## 提交改动

- 基础组件和会话组件分别维护在 `src/components/` 和 `src/ai-elements/`。调整公开 API 时，同步更新导出、Storybook 和中文用法文档。
- UI 改动检查适用的浅色、深色和键盘交互。公开行为变化记录在 [CHANGELOG](CHANGELOG.md) 的「未发布」下，发版时随包版本归档。
- 修改文档注册表后运行 `bun run generate:skills`，将生成结果随改动提交。
- PR 说明改了什么、如何验证，以及公开 API 是否需要迁移。视觉变化可以附上 Storybook 截图。

提交前运行与改动相关的检查：

```sh
bun run typecheck
bun test
bun run check:skills
bun run build-storybook
```
